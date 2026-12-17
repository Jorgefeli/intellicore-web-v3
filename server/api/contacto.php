<?php
// Intellicore · endpoint del formulario de contacto.
// GET  ?token=1 → entrega un token de tiempo firmado (y la clave pública de Turnstile si está activa).
// POST          → valida, aplica antispam y envía el correo. Responde JSON (fetch) o redirige (sin JS).
// La configuración (destinatario, SMTP, secretos) vive FUERA de la carpeta pública: ver config.example.php.
declare(strict_types=1);

header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Referrer-Policy: same-origin');

$configPaths = [getenv('INTELLICORE_CONFIG') ?: '', dirname(__DIR__, 2) . '/intellicore-config.php', __DIR__ . '/../../intellicore-config.php'];
$config = null;
foreach ($configPaths as $p) { if ($p && is_file($p)) { $config = require $p; break; } }

$wantsJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;
function respond(int $code, array $body, bool $json, string $redirect = ''): void {
    http_response_code($code);
    if ($json || $redirect === '') { header('Content-Type: application/json; charset=utf-8'); echo json_encode($body, JSON_UNESCAPED_UNICODE); exit; }
    header('Location: ' . $redirect, true, 303); exit;
}

if (!is_array($config) || empty($config['to']) || empty($config['secret']) || strlen((string)$config['secret']) < 32) {
    error_log('[contacto] Falta configuración válida (intellicore-config.php).');
    respond(503, ['ok' => false, 'message' => 'El formulario no está configurado en el servidor. Su solicitud no fue enviada.'], $wantsJson, '/contacto/?error=config');
}

$secret = (string)$config['secret'];
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// Origen: sólo se aceptan envíos desde los dominios configurados.
$allowed = $config['allowed_origins'] ?? ['https://intellicore.cl', 'https://www.intellicore.cl'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array($origin, $allowed, true)) {
    respond(403, ['ok' => false, 'message' => 'Origen no permitido.'], true);
}

if ($method === 'GET' && isset($_GET['token'])) {
    $ts = (string)time();
    $token = $ts . '.' . hash_hmac('sha256', $ts, $secret);
    $out = ['token' => $token];
    if (!empty($config['turnstile_site_key']) && !empty($config['turnstile_secret'])) $out['turnstile'] = $config['turnstile_site_key'];
    respond(200, $out, true);
}
if ($method !== 'POST') { header('Allow: GET, POST'); respond(405, ['ok' => false, 'message' => 'Método no permitido.'], true); }

$isFetch = ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') === 'fetch';
$back = '/contacto/';

// Límite de envíos por IP (archivo fuera de la carpeta pública).
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$rlDir = $config['rate_dir'] ?? (sys_get_temp_dir() . '/intellicore-rl');
if (!is_dir($rlDir)) @mkdir($rlDir, 0700, true);
$rlFile = $rlDir . '/' . hash('sha256', $ip . $secret);
$now = time();
$hits = [];
if (is_file($rlFile)) { $hits = array_filter(array_map('intval', explode(',', (string)file_get_contents($rlFile))), fn($t) => $t > $now - 3600); }
$limit = (int)($config['rate_limit_per_hour'] ?? 5);
if (count($hits) >= $limit) respond(429, ['ok' => false, 'message' => 'Recibimos varias solicitudes desde su conexión. Intente nuevamente en una hora.'], $wantsJson, $back . '?error=limite');

// Honeypot: si un bot completa el campo oculto, se responde como error genérico y no se envía nada.
if (trim((string)($_POST['website'] ?? '')) !== '') respond(400, ['ok' => false, 'message' => 'No pudimos procesar la solicitud.'], $wantsJson, $back . '?error=1');

// Token de tiempo: obligatorio para envíos con JavaScript; rechaza envíos instantáneos o muy antiguos.
$token = (string)($_POST['token'] ?? '');
if ($token !== '' || $isFetch) {
    [$ts, $sig] = array_pad(explode('.', $token, 2), 2, '');
    $valid = ctype_digit($ts) && hash_equals(hash_hmac('sha256', $ts, $secret), $sig);
    $age = $now - (int)$ts;
    if (!$valid || $age < 3 || $age > 7200) respond(400, ['ok' => false, 'message' => 'La sesión del formulario expiró. Recargue la página e intente nuevamente.'], $wantsJson, $back . '?error=token');
}

// Cloudflare Turnstile (opcional)
if (!empty($config['turnstile_secret'])) {
    $resp = (string)($_POST['cf-turnstile-response'] ?? '');
    $ctx = stream_context_create(['http' => ['method' => 'POST', 'header' => 'Content-Type: application/x-www-form-urlencoded', 'content' => http_build_query(['secret' => $config['turnstile_secret'], 'response' => $resp, 'remoteip' => $ip]), 'timeout' => 8]]);
    $r = json_decode((string)@file_get_contents('https://challenges.cloudflare.com/turnstile/v0/siteverify', false, $ctx), true);
    if (empty($r['success'])) respond(400, ['ok' => false, 'message' => 'No pudimos verificar que la solicitud sea humana. Intente nuevamente.'], $wantsJson, $back . '?error=captcha');
}

// Validación en el servidor
$clean = fn($k, $max) => mb_substr(trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', (string)($_POST[$k] ?? ''))), 0, $max);
$data = [
    'nombre' => $clean('nombre', 100), 'empresa' => $clean('empresa', 120), 'email' => $clean('email', 160),
    'cargo' => $clean('cargo', 100), 'area' => $clean('area', 40), 'telefono' => $clean('telefono', 30),
    'mensaje' => $clean('mensaje', 3000), 'consentimiento' => $clean('consentimiento', 5), 'origen' => $clean('origen', 200),
];
$areas = ['automatizacion-inteligente', 'ciberseguridad', 'infraestructura-ti', 'ingenieria-digital', 'devsense', 'agents-platform', 'hardware', 'alianza', 'otro'];
$errors = [];
if (mb_strlen($data['nombre']) < 2) $errors['nombre'] = 'Ingrese su nombre y apellido.';
if (mb_strlen($data['empresa']) < 2) $errors['empresa'] = 'Ingrese el nombre de su empresa.';
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $data['email'])) $errors['email'] = 'Ingrese un correo válido.';
if (mb_strlen($data['cargo']) < 2) $errors['cargo'] = 'Indique su cargo.';
if (!in_array($data['area'], $areas, true)) $errors['area'] = 'Seleccione un área de interés.';
if ($data['telefono'] !== '' && !preg_match('/^[+\d][\d\s().-]{6,}$/', $data['telefono'])) $errors['telefono'] = 'Teléfono no válido.';
if (mb_strlen($data['mensaje']) < 10) $errors['mensaje'] = 'Cuéntenos brevemente qué necesita.';
if ($data['consentimiento'] !== 'si') $errors['consentimiento'] = 'Debe aceptar la política de privacidad.';
if (preg_match_all('#https?://#i', $data['mensaje']) > 3) $errors['mensaje'] = 'El mensaje contiene demasiados enlaces.';
if ($errors) respond(422, ['ok' => false, 'message' => 'Revise los campos marcados.', 'errors' => $errors], $wantsJson, $back . '?error=validacion');

// Correo
$areaLabel = ['automatizacion-inteligente' => 'Automatización inteligente', 'ciberseguridad' => 'Ciberseguridad', 'infraestructura-ti' => 'Infraestructura TI', 'ingenieria-digital' => 'Ingeniería digital', 'devsense' => 'DevSense', 'agents-platform' => 'Agents Platform', 'hardware' => 'Hardware', 'alianza' => 'Alianza', 'otro' => 'Otro'][$data['area']];
$subject = 'Nueva solicitud web: ' . $areaLabel . ' · ' . $data['empresa'];
$body = "Nueva solicitud desde intellicore.cl\n\n"
    . "Nombre: {$data['nombre']}\nEmpresa: {$data['empresa']}\nCargo: {$data['cargo']}\nCorreo: {$data['email']}\n"
    . "Teléfono: " . ($data['telefono'] ?: '-') . "\nÁrea de interés: {$areaLabel}\n\nMensaje:\n{$data['mensaje']}\n\n"
    . "Consentimiento de privacidad: sí\nFecha: " . date('Y-m-d H:i:s T') . "\nPágina de origen: " . ($data['origen'] ?: '-') . "\n";

$to = is_array($config['to']) ? $config['to'] : [$config['to']];
$from = $config['from'] ?? 'no-reply@intellicore.cl';
$sent = !empty($config['smtp']['host']) ? smtp_send($config['smtp'], $from, $to, $data['email'], $subject, $body) : mail_send($from, $to, $data['email'], $subject, $body);

if (!$sent) {
    error_log('[contacto] Falló el envío de correo.');
    respond(502, ['ok' => false, 'message' => 'No pudimos enviar su solicitud en este momento.'], $wantsJson, $back . '?error=envio');
}
$hits[] = $now; @file_put_contents($rlFile, implode(',', $hits), LOCK_EX);
if (!empty($config['log_file'])) @file_put_contents($config['log_file'], date('c') . "\t" . $data['area'] . "\t" . hash('sha256', $data['email']) . "\n", FILE_APPEND | LOCK_EX);
respond(200, ['ok' => true], $wantsJson, '/contacto/gracias/');

function enc(string $s): string { return '=?UTF-8?B?' . base64_encode($s) . '?='; }

function mail_send(string $from, array $to, string $replyTo, string $subject, string $body): bool {
    $headers = "From: Intellicore Web <{$from}>\r\nReply-To: {$replyTo}\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit";
    return @mail(implode(',', $to), enc($subject), $body, $headers, '-f' . $from);
}

// Cliente SMTP mínimo con STARTTLS/SSL y AUTH LOGIN (sin dependencias).
function smtp_send(array $s, string $from, array $to, string $replyTo, string $subject, string $body): bool {
    $host = $s['host']; $port = (int)($s['port'] ?? 587); $secure = $s['secure'] ?? 'tls';
    $fp = @stream_socket_client(($secure === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port, $errno, $errstr, 15);
    if (!$fp) { error_log("[contacto] SMTP conexión: $errstr"); return false; }
    stream_set_timeout($fp, 15);
    $read = function () use ($fp) { $out = ''; while (($l = fgets($fp, 515)) !== false) { $out .= $l; if (isset($l[3]) && $l[3] === ' ') break; } return $out; };
    $cmd = function (string $c, array $ok) use ($fp, $read) { if ($c !== '') fwrite($fp, $c . "\r\n"); $r = $read(); if (!in_array((int)substr($r, 0, 3), $ok, true)) { error_log('[contacto] SMTP: ' . trim($r)); return false; } return true; };
    $ehlo = 'EHLO ' . ($_SERVER['SERVER_NAME'] ?? 'localhost');
    if (!$cmd('', [220]) || !$cmd($ehlo, [250])) return false;
    if ($secure === 'tls') {
        if (!$cmd('STARTTLS', [220])) return false;
        if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)) return false;
        if (!$cmd($ehlo, [250])) return false;
    }
    if (!empty($s['user'])) {
        if (!$cmd('AUTH LOGIN', [334]) || !$cmd(base64_encode($s['user']), [334]) || !$cmd(base64_encode($s['pass'] ?? ''), [235])) return false;
    }
    if (!$cmd("MAIL FROM:<{$from}>", [250])) return false;
    foreach ($to as $rcpt) if (!$cmd("RCPT TO:<{$rcpt}>", [250, 251])) return false;
    if (!$cmd('DATA', [354])) return false;
    $msg = "From: Intellicore Web <{$from}>\r\nTo: " . implode(', ', $to) . "\r\nReply-To: {$replyTo}\r\nSubject: " . enc($subject)
        . "\r\nDate: " . date('r') . "\r\nMessage-ID: <" . bin2hex(random_bytes(12)) . "@intellicore.cl>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n"
        . preg_replace('/^\./m', '..', str_replace("\n", "\r\n", $body));
    if (!$cmd($msg . "\r\n.", [250])) return false;
    $cmd('QUIT', [221]); fclose($fp);
    return true;
}
