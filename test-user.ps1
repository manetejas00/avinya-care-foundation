param($Token)
$headers = @{Authorization = 'Bearer ' + $Token}
try {
    $r = Invoke-RestMethod -Method Get -Uri 'http://localhost:3001/api/admin-data.php?action=get_admin_data' -Headers $headers
    Write-Output "currentUser: $($r.currentUser)"
    Write-Output "status: $($r.status)"
} catch {
    Write-Error "Error: $($_.Exception.Message)"
}