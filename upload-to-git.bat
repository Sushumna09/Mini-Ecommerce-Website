@echo off
REM Run this after installing Git. Opens in Git Bash if available, else uses system git.
set "ROOT=%~dp0"
cd /d "%ROOT%"

where git >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Git not found in PATH. Install from https://git-scm.com/download/win
    echo Then run this script again, or follow GIT-UPLOAD.md
    pause
    exit /b 1
)

if not exist .git (
    git init
    git add .
    git commit -m "Initial commit: C++ Library, Mini E-commerce, Standalone (INR)"
    git branch -M main
    echo.
    echo Done: repo initialized and first commit created.
    echo Next: add your GitHub remote and push. See GIT-UPLOAD.md
) else (
    echo Git repo already exists. To push updates:
    echo   git add .
    echo   git commit -m "Your message"
    echo   git push
)
pause
