<?php
declare(strict_types=1);
header('Content-Type: application/json');
header('Cache-Control: no-store');
function syncReply(int $code, array $body): void { http_response_code($code); echo json_encode($body); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') syncReply(405, ['status' => 'error', 'message' => 'Method not allowed.']);
require_once __DIR__ . '/db.php';
$privateConfig = dirname(__DIR__, 2) . '/.avinya-google-form.php';
$syncConfig = is_file($privateConfig) ? require $privateConfig : [];
$secret = (string)($syncConfig['secret'] ?? getDbEnv('GOOGLE_FORM_SYNC_SECRET', ''));
$token = preg_replace('/^Bearer\s+/i', '', (string)($_SERVER['HTTP_AUTHORIZATION'] ?? ''));
if (strlen($secret) < 32 || $token === '' || !hash_equals($secret, $token)) {
    syncReply(401, ['status' => 'error', 'message' => 'Invalid sync credentials.']);
}
$raw = file_get_contents('php://input', false, null, 0, 16385);
if ($raw === false || strlen($raw) > 16384) syncReply(413, ['status' => 'error', 'message' => 'Payload too large.']);
$input = json_decode($raw, true);
if (!is_array($input)) syncReply(400, ['status' => 'error', 'message' => 'Invalid JSON payload.']);
$formId = trim((string)($input['formId'] ?? $input['form_id'] ?? ''));
$responseId = trim((string)($input['responseId'] ?? $input['response_id'] ?? ''));
if (!preg_match('/^[A-Za-z0-9_-]{1,200}$/', $formId) || !preg_match('/^[A-Za-z0-9_-]{1,200}$/', $responseId)) {
    syncReply(422, ['status' => 'error', 'message' => 'Invalid form or response id.']);
}

$forms = [];
$preregId = trim((string)($syncConfig['formId'] ?? $syncConfig['preregistrationFormId'] ?? getDbEnv('GOOGLE_PREREGISTRATION_FORM_ID', '')));
$memberId = trim((string)($syncConfig['membershipFormId'] ?? getDbEnv('GOOGLE_MEMBERSHIP_FORM_ID', '')));
if ($preregId !== '') $forms[$preregId] = 'preregistration';
if ($memberId !== '') $forms[$memberId] = 'membership';
$formType = $forms[$formId] ?? '';
if ($formType === '') syncReply(403, ['status' => 'error', 'message' => 'Form is not configured.']);

$submissionId = 'GFORM-' . hash('sha256', $formType . ':' . $formId . ':' . $responseId);

function cleanText($value, int $max = 200): string {
    $text = trim((string)$value);
    if ($text === '') return '';
    $text = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $text);
    return mb_substr(trim((string)$text), 0, $max);
}
function cleanEmail($value): string {
    $email = strtolower(trim((string)$value));
    return filter_var($email, FILTER_VALIDATE_EMAIL) ? $email : '';
}
function cleanPhone($value): string {
    $digits = preg_replace('/\D+/', '', (string)$value);
    if (strlen($digits) === 12 && str_starts_with($digits, '91')) $digits = substr($digits, 2);
    return preg_match('/^[6-9]\d{9}$/', $digits) ? $digits : '';
}

try {
    $pdo = getDatabaseConnection();
    if (!$pdo) throw new RuntimeException('Database unavailable');
    $pdo->exec("CREATE TABLE IF NOT EXISTS google_form_sync_receipts (response_key CHAR(64) PRIMARY KEY, submission_id VARCHAR(100) NOT NULL, form_type VARCHAR(40) NOT NULL DEFAULT '', received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)");

    $record = ['source' => 'google_forms', 'google_form_id' => $formId, 'google_response_id' => $responseId, 'form_type' => $formType];
    $name = ''; $email = ''; $phone = ''; $category = 'Google Form'; $interest = ''; $message = '';

    if ($formType === 'preregistration') {
        $checkups = $input['checkups'] ?? [];
        if (!is_array($checkups) || array_diff($checkups, ['General health', 'Eye', 'Dental', 'ENT', 'Cancer screening', 'Not sure'])) {
            syncReply(422, ['status' => 'error', 'message' => 'Invalid checkups selection.']);
        }
        require_once __DIR__ . '/camp-validation.php';
        $validated = validateCampRegistration(array_merge($input, ['location' => $input['area_location'] ?? '', 'healthConcerns' => $input['health_concerns'] ?? '', 'previousScreening' => $input['prior_screening'] ?? '', 'diagnosedCondition' => $input['prior_cancer_diagnosis'] ?? '', 'familyHistory' => $input['family_cancer_history'] ?? '']));
        if (!empty($validated['errors'])) syncReply(422, ['status' => 'error', 'errors' => $validated['errors']]);
        $d = $validated['data'];
        $name = $d['name']; $email = $d['email']; $phone = $d['phone'];
        $category = 'Camp pre-registration'; $interest = implode(', ', $checkups);
        $record += ['full_name' => $d['name'], 'age' => $d['age'], 'gender' => $d['gender'], 'area_location' => $d['location'], 'checkups' => $checkups, 'health_concerns' => $d['healthConcerns'], 'prior_screening' => $d['previousScreening'], 'prior_cancer_diagnosis' => $d['diagnosedCondition'], 'family_cancer_history' => $d['familyHistory'], 'consent' => true, 'consentVersion' => $d['consentVersion'] ?? '1', 'status' => 'PENDING_REVIEW', 'review_status' => 'PRIVATE_UNREVIEWED'];
    } else {
        $name = cleanText($input['full_name'] ?? $input['name'] ?? '', 120);
        $email = cleanEmail($input['email'] ?? '');
        $phone = cleanPhone($input['phone'] ?? $input['mobile'] ?? '');
        $city = cleanText($input['city'] ?? $input['location'] ?? '', 120);
        $interest = cleanText($input['interest'] ?? $input['membership_type'] ?? 'Membership', 120);
        $message = cleanText($input['message'] ?? $input['note'] ?? '', 1000);
        $consent = filter_var($input['consent'] ?? false, FILTER_VALIDATE_BOOLEAN);
        if ($name === '' || $phone === '' || !$consent) {
            syncReply(422, ['status' => 'error', 'message' => 'Name, valid phone, and consent are required.']);
        }
        $category = 'Membership'; $record += ['city' => $city, 'interest' => $interest, 'message' => $message, 'consent' => true, 'review_status' => 'PRIVATE_UNREVIEWED'];
    }

    $responseKey = hash('sha256', $formType . ':' . $formId . ':' . $responseId);
    $pdo->beginTransaction();
    $claim = $pdo->prepare('INSERT IGNORE INTO google_form_sync_receipts (response_key, submission_id, form_type) VALUES (?, ?, ?)');
    $claim->execute([$responseKey, $submissionId, $formType]);
    if ($claim->rowCount() === 0) { $pdo->commit(); syncReply(200, ['status' => 'ok', 'submissionId' => $submissionId, 'duplicate' => true]); }

    $stmt = $pdo->prepare("INSERT INTO form_submissions (submission_id, form_type, name, email, phone, category, interest, message, delivery_status, raw_payload) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([$submissionId, $formType, $name, $email, $phone, $category, $interest, $message, $email ? 'PENDING' : 'SKIPPED', json_encode($record, JSON_UNESCAPED_UNICODE)]);

    $status = $email ? 'FAILED' : 'SKIPPED';
    if ($email && $formType === 'preregistration') {
        try {
            require_once __DIR__ . '/smtp-mailer.php';
            $html = strtr((string)file_get_contents(__DIR__ . '/templates/camp-confirmation.html'), ['__CAMP_NAME__' => htmlspecialchars($name, ENT_QUOTES, 'UTF-8'), '__CAMP_REFERENCE__' => htmlspecialchars($submissionId, ENT_QUOTES, 'UTF-8')]);
            if (sendPHPSMTP($email, 'Your Mega Health Camp Registration - AvinyaCareFoundation', $html)) $status = 'SENT';
        } catch (Throwable $e) { $status = 'FAILED'; }
        $pdo->prepare('UPDATE form_submissions SET delivery_status=?, user_email_sent=? WHERE submission_id=?')->execute([$status, $status === 'SENT' ? 1 : 0, $submissionId]);
    }
    $pdo->commit();
    syncReply(200, ['status' => 'ok', 'submissionId' => $submissionId, 'duplicate' => false, 'formType' => $formType]);
} catch (Throwable $e) {
    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) $pdo->rollBack();
    syncReply(503, ['status' => 'error', 'message' => 'Sync unavailable. Retry later.']);
}
