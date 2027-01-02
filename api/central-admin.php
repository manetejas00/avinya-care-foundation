<?php
/**
 * Centralized admin module catalogue and signed cross-site admin handoff.
 *
 * Reads the shared adm_* RBAC tables when SHARED_DB_ENABLED=true; otherwise
 * falls back to the NGO users table. Never exposes credentials or secrets.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('Access-Control-Allow-Origin: https://diagnostics.avinyacarefoundation.org');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require_once __DIR__ . '/rate_limiter.php';
enforcePhpRateLimit(30, 60);
require_once __DIR__ . '/db.php';

$pdo = getDatabaseConnection();
if ($pdo === null) {
    http_response_code(503);
    echo json_encode(['status' => 'error', 'message' => 'Admin database unavailable.']);
    exit;
}

$token = getBearerToken();
$authenticated = $token !== '' && verifyAndRehydrateAdminToken($pdo, $token);
if (!$authenticated && session_status() === PHP_SESSION_ACTIVE && !empty($_SESSION['admin_token'])) {
    $authenticated = verifyAndRehydrateAdminToken($pdo, (string) $_SESSION['admin_token']);
}
if (!$authenticated) {
    http_response_code(401);
    echo json_encode(['status' => 'error', 'message' => 'Administrator authentication required.']);
    exit;
}

$role = strtolower((string) ($_SESSION['user_role'] ?? 'viewer'));
$email = (string) ($_SESSION['user_email'] ?? '');
$sharedEnabled = strtolower(getDbEnv('SHARED_DB_ENABLED')) === 'true';

$modules = [
    ['site' => 'ngo', 'key' => 'donations', 'label' => 'Donations & submissions', 'href' => '/admin/submissions', 'roles' => ['admin', 'super_admin', 'manager']],
    ['site' => 'ngo', 'key' => 'camps', 'label' => 'Health camps', 'href' => '/admin/camps', 'roles' => ['admin', 'super_admin', 'manager']],
    ['site' => 'ngo', 'key' => 'gallery', 'label' => 'Gallery', 'href' => '/admin/gallery', 'roles' => ['admin', 'super_admin', 'manager']],
    ['site' => 'ngo', 'key' => 'users', 'label' => 'Users & RBAC', 'href' => '/admin/users', 'roles' => ['admin', 'super_admin']],
    ['site' => 'ngo', 'key' => 'settings', 'label' => 'Site settings', 'href' => '/admin/settings', 'roles' => ['admin', 'super_admin']],
    ['site' => 'diag', 'key' => 'dashboard', 'label' => 'Diagnostics dashboard', 'href' => 'https://diagnostics.avinyacarefoundation.org/admin', 'roles' => ['admin', 'super_admin', 'manager', 'diag_admin', 'diag_staff']],
    ['site' => 'diag', 'key' => 'tests', 'label' => 'Diagnostics lab catalogue', 'href' => 'https://diagnostics.avinyacarefoundation.org/admin/tests', 'roles' => ['admin', 'super_admin', 'manager', 'diag_admin', 'diag_staff']],
    ['site' => 'diag', 'key' => 'appointments', 'label' => 'Diagnostics appointments', 'href' => 'https://diagnostics.avinyacarefoundation.org/admin/appointments', 'roles' => ['admin', 'super_admin', 'manager', 'diag_admin', 'diag_staff']],
    ['site' => 'diag', 'key' => 'crm', 'label' => 'Diagnostics CRM', 'href' => 'https://diagnostics.avinyacarefoundation.org/admin/crm', 'roles' => ['admin', 'super_admin', 'manager', 'diag_admin', 'diag_staff']],
];

$visible = array_values(array_filter($modules, static fn (array $m): bool => in_array($role, $m['roles'], true)));
$action = strtolower(trim((string) ($_GET['action'] ?? 'modules')));

if ($action === 'handoff') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode(['status' => 'error', 'message' => 'POST required.']);
        exit;
    }
    if (!$sharedEnabled || !in_array($role, ['admin', 'super_admin', 'manager'], true)) {
        http_response_code(403);
        echo json_encode(['status' => 'error', 'message' => 'Cross-site admin handoff is not enabled for this account.']);
        exit;
    }
    $secret = getDbEnv('SHARED_ADMIN_API_SECRET');
    if (strlen($secret) < 32) {
        http_response_code(503);
        echo json_encode(['status' => 'error', 'message' => 'Shared admin secret is not configured.']);
        exit;
    }
    $payload = rtrim(strtr(base64_encode(json_encode([
        'email' => $email,
        'role' => $role,
        'exp' => time() + 90,
        'nonce' => bin2hex(random_bytes(12)),
    ], JSON_THROW_ON_ERROR)), '+/', '-_'), '=');
    $sig = rtrim(strtr(base64_encode(hash_hmac('sha256', $payload, $secret, true)), '+/', '-_'), '=');
    echo json_encode([
        'status' => 'ok',
        'sharedToken' => $payload . '.' . $sig,
        'expiresInSeconds' => 90,
        'target' => 'https://diagnostics.avinyacarefoundation.org/api/v1/shared-admin/handoff',
    ]);
    exit;
}

echo json_encode([
    'status' => 'ok',
    'site' => 'ngo',
    'sharedDatabase' => $sharedEnabled,
    'role' => $role,
    'modules' => $visible,
]);
