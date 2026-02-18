# PowerShell script to initialize Git and prepare for upload
# Run this in PowerShell: .\setup-git.ps1

$ErrorActionPreference = "Stop"

Write-Host "=== Git Setup for Project ===" -ForegroundColor Cyan
Write-Host ""

# Try to find Git
$gitPath = $null
$possiblePaths = @(
    "git",
    "C:\Program Files\Git\bin\git.exe",
    "C:\Program Files (x86)\Git\bin\git.exe",
    "$env:LOCALAPPDATA\Programs\Git\bin\git.exe"
)

foreach ($path in $possiblePaths) {
    try {
        $result = & $path --version 2>&1
        if ($LASTEXITCODE -eq 0 -or $result -match "git version") {
            $gitPath = $path
            Write-Host "Found Git: $path" -ForegroundColor Green
            Write-Host "Version: $result" -ForegroundColor Green
            break
        }
    } catch {
        continue
    }
}

if (-not $gitPath) {
    Write-Host "Git not found in PATH or common locations." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please either:" -ForegroundColor Yellow
    Write-Host "1. Open Git Bash and run the commands manually (see GIT-UPLOAD.md)" -ForegroundColor Yellow
    Write-Host "2. Add Git to your PATH, then run this script again" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To add Git to PATH:" -ForegroundColor Yellow
    Write-Host "  - Find Git installation (usually C:\Program Files\Git\bin)" -ForegroundColor Yellow
    Write-Host "  - Add it to System Environment Variables > Path" -ForegroundColor Yellow
    exit 1
}

# Change to project directory
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectRoot
Write-Host ""
Write-Host "Project directory: $projectRoot" -ForegroundColor Cyan
Write-Host ""

# Initialize Git if needed
if (Test-Path ".git") {
    Write-Host "Git repository already initialized." -ForegroundColor Yellow
} else {
    Write-Host "Initializing Git repository..." -ForegroundColor Cyan
    & $gitPath init
    Write-Host "Done." -ForegroundColor Green
}

# Add all files
Write-Host ""
Write-Host "Adding all files..." -ForegroundColor Cyan
& $gitPath add .
Write-Host "Done." -ForegroundColor Green

# Check status
Write-Host ""
Write-Host "Git status:" -ForegroundColor Cyan
& $gitPath status --short

# Create initial commit
Write-Host ""
$hasChanges = & $gitPath diff --cached --quiet 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Creating initial commit..." -ForegroundColor Cyan
    & $gitPath commit -m "Initial commit: C++ Library, Mini E-commerce, Standalone (INR)"
    Write-Host "Done." -ForegroundColor Green
} else {
    Write-Host "No changes to commit (everything already committed)." -ForegroundColor Yellow
}

# Set main branch
Write-Host ""
Write-Host "Setting branch to 'main'..." -ForegroundColor Cyan
& $gitPath branch -M main 2>&1 | Out-Null
Write-Host "Done." -ForegroundColor Green

# Check remote
Write-Host ""
Write-Host "Checking for remote repository..." -ForegroundColor Cyan
$remote = & $gitPath remote get-url origin 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "Remote already configured: $remote" -ForegroundColor Green
    Write-Host ""
    Write-Host "To push:" -ForegroundColor Cyan
    Write-Host "  git push -u origin main" -ForegroundColor White
} else {
    Write-Host "No remote configured yet." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Create a new repository on GitHub/GitLab/etc." -ForegroundColor White
    Write-Host "2. Run this command (replace with your repo URL):" -ForegroundColor White
    Write-Host ""
    Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "3. Then push:" -ForegroundColor White
    Write-Host ""
    Write-Host "   git push -u origin main" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=== Setup Complete ===" -ForegroundColor Green
