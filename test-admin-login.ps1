$token = 'AVG-SESS-d4132fff06db0d3f4b130c7273fd08120024744284a51f6d'
$headers = @{Authorization = 'Bearer ' + $token}
$r = Invoke-RestMethod -Method Get -Uri 'http://localhost:3001/api/admin-data.php?action=get_admin_data' -Headers $headers
Write-Output "=== ADMIN LOGIN INFO ==="
Write-Output "Status: $($r.status)"
Write-Output "Current user:`n$($r.currentUser | ConvertTo-Json -Depth 6)"
Write-Output "`nAnalytics:`n$($r.analytics | ConvertTo-Json -Depth 4)"
Write-Output "`nData counts:`n"
$d = $r.data
Write-Output "  Form submissions: $($d.formSubmissions.length)"
Write-Output "  Diagnostic bookings: $($d.diagnosticBookings.length)"
Write-Output "  Users catalog: $($d.usersCatalog.length)"
Write-Output "  Tests catalog: $($d.testsCatalog.length)"
Write-Output "  Galleries catalog: $($d.galleriesCatalog.length)"
Write-Output "  Crowdfunding campaigns: $($d.campaignsCatalog.length)"
Write-Output "  Doctors catalog: $($d.doctorsCatalog.length)"