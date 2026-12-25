@echo off
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js 24 first. & pause & exit /b 1)
if not exist node_modules\next call npm ci
if errorlevel 1 goto fail
echo Open http://127.0.0.1:3000 once the server is ready.
call npm run demo
:fail
pause
