@echo off
echo Checking if server is running on port 3000...
timeout /t 5 /nobreak
curl http://localhost:3000 2>nul
if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo SUCCESS! Server is running!
    echo ========================================
    echo.
    echo Visit: http://localhost:3000
    echo.
    echo Test Login:
    echo   Email: rajesh@example.com
    echo   Password: password123
    echo.
) else (
    echo.
    echo Server is still starting...
    echo Please wait a moment and check the other terminal window.
    echo.
)
pause
