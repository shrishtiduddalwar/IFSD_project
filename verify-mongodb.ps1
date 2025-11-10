# Quick MongoDB Verification Script
Write-Host "Verifying MongoDB Installation..." -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB commands are available
$mongod = Get-Command mongod -ErrorAction SilentlyContinue
$mongosh = Get-Command mongosh -ErrorAction SilentlyContinue

if ($mongod -or $mongosh) {
    Write-Host "✓ MongoDB is installed!" -ForegroundColor Green
    
    # Check service
    $service = Get-Service -Name MongoDB -ErrorAction SilentlyContinue
    if ($service) {
        Write-Host "Service Status: $($service.Status)" -ForegroundColor $(if ($service.Status -eq 'Running') { 'Green' } else { 'Yellow' })
        
        if ($service.Status -ne 'Running') {
            Write-Host ""
            Write-Host "Attempting to start MongoDB service..." -ForegroundColor Yellow
            try {
                Start-Service -Name MongoDB
                Write-Host "✓ MongoDB service started!" -ForegroundColor Green
            } catch {
                Write-Host "✗ Could not start service. Try running as Administrator:" -ForegroundColor Red
                Write-Host "  net start MongoDB" -ForegroundColor Gray
            }
        }
    }
    
    # Test connection
    Start-Sleep -Seconds 2
    $portCheck = Test-NetConnection -ComputerName localhost -Port 27017 -InformationLevel Quiet -WarningAction SilentlyContinue
    if ($portCheck) {
        Write-Host "✓ MongoDB is running on port 27017!" -ForegroundColor Green
        Write-Host ""
        Write-Host "✅ MongoDB is ready to use!" -ForegroundColor Green
        Write-Host ""
        Write-Host "Next: Restart your backend server and try signing up!" -ForegroundColor Cyan
    } else {
        Write-Host "✗ MongoDB is not listening on port 27017" -ForegroundColor Red
        Write-Host "  Try: net start MongoDB" -ForegroundColor Yellow
    }
} else {
    Write-Host "✗ MongoDB is not installed or not in PATH" -ForegroundColor Red
    Write-Host "  Please install MongoDB first" -ForegroundColor Yellow
}

Write-Host ""

