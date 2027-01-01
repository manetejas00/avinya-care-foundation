<?php
declare(strict_types=1);

// Included only after admin-data.php authenticates an admin/manager session.
if (!isset($userRole, $action, $data)) { http_response_code(403); echo json_encode(['status' => 'error', 'message' => 'Authenticated admin access required.']); return; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { http_response_code(405); echo json_encode(['status' => 'error', 'message' => 'Use POST.']); return; }
if (!in_array(strtolower((string) $userRole), ['admin', 'manager', 'superadmin'], true)) { http_response_code(403); echo json_encode(['status' => 'error', 'message' => 'Administrator permissions required.']); return; }

require_once __DIR__ . '/camp-catalog.php';

try {
    if ($action === 'save_camp') {
        $camp = is_array($data['camp'] ?? null) ? $data['camp'] : $data;
        $saved = campCatalogSave($camp);
        logActivity('CAMP_SAVED', 'admin', $_SESSION['admin_email'] ?? 'admin', 'Saved camp ' . $saved['title'], ['id' => $saved['id']]);
        echo json_encode(['status' => 'ok', 'message' => 'Camp saved.', 'camp' => $saved], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        return;
    }
    if ($action === 'delete_camp') {
        $id = trim((string) ($data['id'] ?? ''));
        if ($id === '') { http_response_code(422); echo json_encode(['status' => 'error', 'message' => 'Camp ID is required.']); return; }
        $deleted = campCatalogDelete($id);
        if (!$deleted) { http_response_code(404); echo json_encode(['status' => 'error', 'message' => 'Camp not found.']); return; }
        logActivity('CAMP_DELETED', 'admin', $_SESSION['admin_email'] ?? 'admin', 'Deleted camp ' . $id, ['id' => $id]);
        echo json_encode(['status' => 'ok', 'message' => 'Camp deleted.']);
        return;
    }
    http_response_code(404);
    echo json_encode(['status' => 'error', 'message' => 'Unknown camp action.']);
} catch (InvalidArgumentException $error) {
    http_response_code(422);
    echo json_encode(['status' => 'error', 'message' => $error->getMessage()]);
} catch (Throwable $error) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Unable to complete the camp action.']);
}
