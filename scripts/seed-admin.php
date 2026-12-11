<?php
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

$email = strtolower(trim($argv[1] ?? ''));
$name = trim($argv[2] ?? 'Staff Administrator');
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 255 || $name === '' || strlen($name) > 255) {
    fwrite(STDERR, "Usage: php scripts/seed-admin.php EMAIL [NAME] < password-file\n");
    exit(2);
}

$line = fgets(STDIN);
$password = $line === false ? '' : rtrim($line, "\r\n");
if (strlen($password) < 12 || strlen($password) > 72 || trim($password) !== $password ||
    !preg_match('/[a-z]/', $password) || !preg_match('/[A-Z]/', $password) ||
    !preg_match('/[0-9]/', $password) || !preg_match('/[^a-zA-Z0-9\s]/', $password)) {
    fwrite(STDERR, "Provide a 12–72 byte temporary password with uppercase, lowercase, a number, and a symbol.\n");
    exit(2);
}

require_once __DIR__ . '/../api/db.php';

try {
    $db = getDatabaseConnection();
    if ($db === null) {
        throw new RuntimeException('Database connection unavailable');
    }
    $insert = $db->prepare(
        "INSERT INTO users (user_id, name, email, password_hash, role, status, must_change_password)
         VALUES (?, ?, ?, ?, 'admin', 'active', 1)"
    );
    $insert->execute(['usr-admin-' . bin2hex(random_bytes(12)), $name, $email, password_hash($password, PASSWORD_DEFAULT)]);
    fwrite(STDOUT, "Admin created. Password change required at first sign-in.\n");
} catch (PDOException $error) {
    if (($error->errorInfo[1] ?? null) === 1062) {
        fwrite(STDERR, "An account with that email already exists.\n");
        exit(3);
    }
    fwrite(STDERR, "Could not create the admin account.\n");
    exit(1);
} catch (Throwable $error) {
    fwrite(STDERR, "Could not create the admin account.\n");
    exit(1);
}
