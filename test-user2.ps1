$Token = 'AVG-SESS-d4132fff06db0d3f4b130c7273fd08120024744284a51f6d'
$headers = @{Authorization = 'Bearer ' + $Token}
$r = Invoke-RestMethod -Method Get -Uri 'http://localhost:3001/api/admin-data.php?action=get_admin_data' -Headers $headers
Write-Output "Full response:"
Write-Output $r | ConvertTo-Json -Depth 8