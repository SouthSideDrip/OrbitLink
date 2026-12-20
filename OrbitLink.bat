"@echo off
setlocal
cd /d "%~dp0"

echo Starting OrbitLink...

docker info >nul 2>&1

if errorlevel 1 (
    start "" "%ProgramFiles%\Docker\Docker\Docker Desktop.exe"
)

:waitdocker
docker info >nul 2>&1
if errorlevel 1 (
    timeout /t 3 /nobreak >nul
    goto waitdocker
)

docker start orbitlink_db
if errorlevel 1 (
    echo Database container not found.
    pause
    exit /b 1
)

:waitdb
docker exec orbitlink_db pg_isready -U orbitlink_user -d orbitlink >nul 2>&1
if errorlevel 1 (
    timeout /t 2 /nobreak >nul
    goto waitdb
)

echo Database ready.

curl.exe -fsS http://localhost:8080/api/services >nul 2>&1
if errorlevel 1 (
    start "OrbitLink Backend" /D "%~dp0SourceCode\backend" cmd /k "mvnw.cmd spring-boot:run"
)

curl.exe -fsS http://localhost:5173 >nul 2>&1
if errorlevel 1 (
    start "OrbitLink Frontend" /D "%~dp0SourceCode\frontend" cmd /k "npm run dev -- --port 5173 --strictPort"
)

set attempts=0

:waitapp
set /a attempts+=1
if %attempts% GTR 90 (
    echo Startup timed out. Check the logs.
    pause
    exit /b 1
)

timeout /t 2 /nobreak >nul

curl.exe -fsS http://localhost:8080/api/services >nul 2>&1
if errorlevel 1 goto waitapp

curl.exe -fsS http://localhost:5173 >nul 2>&1
if errorlevel 1 goto waitapp

start "" http://localhost:5173

echo OrbitLink is running.
exit /b 0"