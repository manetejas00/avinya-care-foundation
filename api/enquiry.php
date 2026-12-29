<?php
declare(strict_types=1);

// Anonymous, write-only requests. Never accept session or payment state here.
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store');
header('X-Content-Type-Options: nosniff');

function enquiryResponse(int $code, array $body = []): never {
    http_response_code($code);
    echo json_encode(['status' => $code < 300 ? 'ok' : 'error'] + $body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    enquiryResponse(405);
}

// Require a non-simple browser request and do not grant CORS access.
$host = strtolower($_SERVER['HTTP_HOST'] ?? '');
$origins = ['https://' . $host];
if (PHP_SAPI === 'cli-server') $origins[] = 'http://' . $host;
if (($_SERVER['HTTP_X_AVINYA_FORM'] ?? '') !== '1' ||
    ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'same-origin') !== 'same-origin' ||
    (isset($_SERVER['HTTP_ORIGIN']) && !in_array(strtolower($_SERVER['HTTP_ORIGIN']), $origins, true))) enquiryResponse(403);

if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') enquiryResponse(415);
require_once __DIR__ . '/rate_limiter.php';
enforcePhpRateLimit(8, 60);
$raw = file_get_contents('php://input', false, null, 0, 8193);
if ($raw === false || strlen($raw) > 8192) enquiryResponse(413);
$data = json_decode($raw, true, 4);
if (!is_array($data) || !is_string($data['kind'] ?? null)) enquiryResponse(400);

$types = [
    'membership' => ['membership', 'email'],
    'contact' => ['contact', 'email', 'message'],
    'donation' => ['donation', 'email', 'phone', 'amount'],
    'volunteer' => ['volunteer', 'email', 'phone'],
    'partner' => ['partnership', 'email', 'organization'],
    'assistance' => ['support', 'phone'],
];
$kind = $data['kind'];
if (!isset($types[$kind]) || ($data['consent'] ?? null) !== true || ($data['website'] ?? '') !== '') enquiryResponse(422);
$fields = $types[$kind];
$formType = array_shift($fields);
$fields = array_merge(['requestId', 'name'], $fields);
if (array_diff(array_keys($data), [...$fields, 'kind', 'consent', 'website'])) enquiryResponse(422);
foreach ($fields as $field) {
    if (!is_string($data[$field] ?? null)) enquiryResponse(422);
    $value = trim($data[$field]);
    $limit = ['message' => 600, 'email' => 254][$field] ?? 100;
    if ($value === '' || mb_strlen($value, 'UTF-8') > $limit ||
        preg_match('/[<>\x00-\x09\x0B\x0C\x0E-\x1F\x7F]/', $value) ||
        ($field !== 'message' && preg_match('/[\r\n]/', $value))) enquiryResponse(422);
    $data[$field] = $value;
}
if (!preg_match('/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/D', $data['requestId'])) enquiryResponse(422);
if (isset($data['email']) && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) enquiryResponse(422);
if (isset($data['phone']) && !preg_match('/^(?:\+91)?[6-9]\d{9}$/D', $data['phone'])) enquiryResponse(422);
if (isset($data['amount']) && (!preg_match('/^\d{1,8}(?:\.\d{1,2})?$/D', $data['amount']) ||
    (float)$data['amount'] < 100 || (float)$data['amount'] > 10000000)) enquiryResponse(422);

// Use the existing unique submission_id for idempotent retries. No raw request copy.
$id = 'SUB-' . $data['requestId'];
$row = [
    'submission_id' => $id, 'form_type' => $formType, 'name' => $data['name'],
    'email' => $data['email'] ?? '', 'phone' => $data['phone'] ?? null,
    'organization' => $data['organization'] ?? null, 'amount' => $data['amount'] ?? 0,
    'message' => $kind === 'assistance' ? 'Callback requested' : ($data['message'] ?? null),
    'raw_payload' => json_encode(['consent' => true, 'purpose' => $kind, 'notice' => 'enquiry-v1', 'at' => gmdate('c')]),
];

// Local PHP test servers never load production environment files, send mail or use MySQL.
if (PHP_SAPI === 'cli-server') {
    $path = getenv('AVINYA_TEST_INBOX');
    $inbox = $path ? realpath($path) : false;
    if (!in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true) || !$inbox ||
        !is_dir($inbox) || str_starts_with($inbox . DIRECTORY_SEPARATOR, dirname(__DIR__) . DIRECTORY_SEPARATOR)) enquiryResponse(503);
    $file = $inbox . DIRECTORY_SEPARATOR . $id . '.json';
    $handle = @fopen($file, 'xb');
    if (!$handle) {
        if (!is_file($file)) enquiryResponse(503);
        enquiryResponse(200, ['submissionId' => $id, 'preview' => true]);
    }
    $encoded = json_encode($row, JSON_THROW_ON_ERROR);
    $saved = fwrite($handle, $encoded) === strlen($encoded);
    fclose($handle);
    if (!$saved) { @unlink($file); enquiryResponse(503); }
    enquiryResponse(201, ['submissionId' => $id, 'preview' => true]);
}

try {
    require_once __DIR__ . '/db.php';
    $pdo = getDatabaseConnection();
    if (!$pdo) enquiryResponse(503);
    $stmt = $pdo->prepare("INSERT INTO form_submissions
        (submission_id, form_type, name, email, phone, organization, amount, message, raw_payload, payment_status, delivery_status)
        VALUES (:submission_id, :form_type, :name, :email, :phone, :organization, :amount, :message, :raw_payload, 'PENDING', 'PENDING')");
    $stmt->execute($row);
} catch (PDOException $error) {
    if (($error->errorInfo[1] ?? null) === 1062) enquiryResponse(200, ['submissionId' => $id]);
    enquiryResponse(503);
} catch (Throwable) {
    enquiryResponse(503);
}

// Delivery is best-effort after persistence. Keep all visitor text out of notifications.
try {
    require_once __DIR__ . '/smtp-mailer.php';
    $admin = getDbEnv('ADMIN_EMAIL');
    $enabled = getDbEnv('SMTP_PASS') !== '' && getDbEnv('SMTP_USER') !== '';
    $adminSent = $enabled && $admin !== '' && sendPHPSMTP($admin, "New foundation request $id",
        "<p>Sign in to the staff dashboard to review reference $id.</p>");
    $note = $kind === 'donation' ? 'No payment has been taken. This is an enquiry acknowledgement only.' : '';
    $userSent = $enabled && $row['email'] !== '' && sendPHPSMTP($row['email'], "Avinya Care Foundation request $id",
        "<p>Thank you for contacting Avinya Care Foundation. Your reference is $id.</p><p>$note</p>");
    $status = $adminSent && ($userSent || $row['email'] === '') ? 'SENT' : (($adminSent || $userSent) ? 'PARTIAL' : 'FAILED');
    $pdo->prepare('UPDATE form_submissions SET user_email_sent=?, admin_email_sent=?, delivery_status=? WHERE submission_id=?')
        ->execute([(int)$userSent, (int)$adminSent, $status, $id]);
} catch (Throwable) {
    error_log('Enquiry notification status could not be confirmed.');
}
enquiryResponse(201, ['submissionId' => $id]);
