# MongoDB Installation Helper Script for Windows
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "MongoDB Installation Helper" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB is already installed
Write-Host "Checking if MongoDB is installed..." -ForegroundColor Yellow
$mongodPath = Get-Command mongod -ErrorAction SilentlyContinue
$mongoshPath = Get-Command mongosh -ErrorAction SilentlyContinue

if ($mongodPath -or $mongoshPath) {
    Write-Host "MongoDB appears to be installed!" -ForegroundColor Green
    Write-Host ""
    
    # Check MongoDB service
    $mongoService = Get-Service -Name MongoDB -ErrorAction SilentlyContinue
    if ($mongoService) {
        $status = $mongoService.Status
        Write-Host "MongoDB Service Status: $status" -ForegroundColor $(if ($status -eq 'Running') { 'Green' } else { 'Yellow' })
        
        if ($status -ne 'Running') {
            Write-Host ""
            Write-Host "Starting MongoDB service..." -ForegroundColor Yellow
            try {
                Start-Service -Name MongoDB -ErrorAction Stop
                Write-Host "MongoDB service started successfully!" -ForegroundColor Green
            } catch {
                Write-Host "Failed to start MongoDB service. You may need to run as Administrator." -ForegroundColor Red
                Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
            }
        }
    } else {
        Write-Host "MongoDB service not found. MongoDB may not be installed as a service." -ForegroundColor Yellow
    }
} else {
    Write-Host "MongoDB is not installed or not in PATH" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please follow these steps to install MongoDB:" -ForegroundColor Yellow
    Write-Host "1. Download MongoDB from: https://www.mongodb.com/try/download/community" -ForegroundColor White
    Write-Host "2. Run the installer and follow the installation wizard" -ForegroundColor White
    Write-Host "3. Make sure to install MongoDB as a Windows Service" -ForegroundColor White
    Write-Host "4. Run this script again after installation" -ForegroundColor White
    Write-Host ""
    Write-Host "Opening MongoDB download page in your browser..." -ForegroundColor Cyan
    Start-Sleep -Seconds 2
    Start-Process "https://www.mongodb.com/try/download/community"
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Checking MongoDB Data Directory" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if data directory exists
$dataDir = "C:\data\db"
$logDir = "C:\data\log"

if (!(Test-Path $dataDir)) {
    Write-Host "Creating data directory: $dataDir" -ForegroundColor Yellow
    try {
        New-Item -ItemType Directory -Path $dataDir -Force | Out-Null
        Write-Host "Data directory created" -ForegroundColor Green
    } catch {
        Write-Host "Failed to create data directory. You may need Administrator rights." -ForegroundColor Red
        Write-Host "Please create manually: $dataDir" -ForegroundColor Yellow
    }
} else {
    Write-Host "Data directory exists: $dataDir" -ForegroundColor Green
}

if (!(Test-Path $logDir)) {
    Write-Host "Creating log directory: $logDir" -ForegroundColor Yellow
    try {
        New-Item -ItemType Directory -Path $logDir -Force | Out-Null
        Write-Host "Log directory created" -ForegroundColor Green
    } catch {
        Write-Host "Failed to create log directory. You may need Administrator rights." -ForegroundColor Red
        Write-Host "Please create manually: $logDir" -ForegroundColor Yellow
    }
} else {
    Write-Host "Log directory exists: $logDir" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Testing MongoDB Connection" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Test if MongoDB is listening on port 27017
$portCheck = Test-NetConnection -ComputerName localhost -Port 27017 -InformationLevel Quiet -WarningAction SilentlyContinue

if ($portCheck) {
    Write-Host "MongoDB is listening on port 27017" -ForegroundColor Green
    Write-Host ""
    Write-Host "MongoDB appears to be running!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Make sure your backend .env file has:" -ForegroundColor White
    Write-Host "   MONGODB_URI=mongodb://localhost:27017/inventory_management" -ForegroundColor Gray
    Write-Host "2. Restart your backend server" -ForegroundColor White
    Write-Host "3. Try signing up at http://localhost:3000/signup" -ForegroundColor White
} else {
    Write-Host "MongoDB is not listening on port 27017" -ForegroundColor Red
    Write-Host ""
    Write-Host "This could mean:" -ForegroundColor Yellow
    Write-Host "1. MongoDB is not installed" -ForegroundColor White
    Write-Host "2. MongoDB service is not running" -ForegroundColor White
    Write-Host "3. MongoDB is configured to use a different port" -ForegroundColor White
    Write-Host ""
    Write-Host "To start MongoDB service manually:" -ForegroundColor Cyan
    Write-Host "  net start MongoDB" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Or check services:" -ForegroundColor Cyan
    Write-Host "  services.msc" -ForegroundColor Gray
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Installation Helper Complete" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
