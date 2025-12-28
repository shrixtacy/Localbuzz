@echo off
echo 🏛️ Setting up Bhubaneswar Local Guide...
echo.

echo 📦 Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Frontend setup failed!
    pause
    exit /b 1
)

echo.
echo 🐍 Installing backend dependencies...
cd backend
call pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo ❌ Backend setup failed!
    pause
    exit /b 1
)

cd ..
echo.
echo ✅ Setup complete!
echo.
echo 🚀 To start the application:
echo   1. Run: npm run dev (for frontend)
echo   2. Run: cd backend && python start.py (for backend)
echo.
pause