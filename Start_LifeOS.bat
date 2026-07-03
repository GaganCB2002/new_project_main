@echo off
title LifeOS AI Launcher
color 0B

echo ==============================================================
echo                 LifeOS AI - Startup Bot
echo ==============================================================
echo.
echo Initializing Frontend, Backend, and Database...
echo.

:: Ensure we are in the script's directory
cd /d "%~dp0"

:: 1. Database Generation
echo [1/3] Checking Database (SQLite)...
call npx prisma generate
echo.

:: 2. Start Database Viewer in the background
echo [2/3] Starting Database Viewer (Prisma Studio)...
start "LifeOS Database" cmd /c "npx prisma studio"
echo.

:: 3. Start Next.js Server (Frontend + Backend)
echo [3/3] Starting AI Backend and Web Frontend...
start "LifeOS Server" cmd /k "npm run dev -- -H 0.0.0.0"

echo.
echo Waiting for the server to spin up...
timeout /t 5 /nobreak >nul

:: 4. Open the browser automatically
echo Opening LifeOS in your default browser...
start http://localhost:3000

echo.
echo ==============================================================
echo  LifeOS is now running! 
echo  - Your Database Viewer is open on port 5555
echo  - Your App is running on port 3000
echo  - You can also access it on your phone via http://10.242.130.235:3000
echo ==============================================================
echo.
echo (You can safely close this blue window, the servers are running in separate windows)
pause >nul
