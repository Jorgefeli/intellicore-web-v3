<?php
// Copie este archivo como intellicore-config.php UN NIVEL ARRIBA de public_html (fuera de la carpeta pública).
// Ejemplo en cPanel: /home/USUARIO/intellicore-config.php  (el sitio vive en /home/USUARIO/public_html).
// Nunca lo suba al repositorio ni a public_html.
return [
    'to'     => ['contacto@intellicore.cl'],          // destinatario(s) de las solicitudes
    'from'   => 'no-reply@intellicore.cl',            // remitente: debe ser una casilla del dominio (SPF/DKIM)
    'secret' => 'REEMPLAZAR_POR_64_CARACTERES_ALEATORIOS', // php -r "echo bin2hex(random_bytes(32));"
    'allowed_origins' => ['https://intellicore.cl', 'https://www.intellicore.cl'],
    'rate_limit_per_hour' => 5,
    'rate_dir' => __DIR__ . '/intellicore-rl',        // carpeta fuera de public_html para el límite por IP
    'log_file' => __DIR__ . '/intellicore-contacto.log', // registro sin datos personales (área + hash del correo)

    // SMTP recomendado (la función mail() de hosting compartido suele terminar en spam).
    // Deje 'host' vacío para usar mail().
    'smtp' => [
        'host'   => '',            // p. ej. smtp.office365.com o el servidor de correo de cPanel
        'port'   => 587,
        'secure' => 'tls',         // 'tls' (STARTTLS, puerto 587) o 'ssl' (puerto 465)
        'user'   => '',
        'pass'   => '',
    ],

    // Cloudflare Turnstile opcional (antispam visible). Deje vacío para desactivarlo.
    'turnstile_site_key' => '',
    'turnstile_secret'   => '',
];
