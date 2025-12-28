@echo off
echo 🏛️ Starting Bhubaneswar Local Guide Development Servers...
echo.

echo 🚀 Starting backend server...
start "Backend API" cmd /k "cd backend && python start.py"

timeout /t 3 /nobreak > nul

echo 🌐 Starting frontend server...
start "Frontend Dev" cmd /k "npm run dev"

echo.
echo ✅ Both servers are starting...
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend: http://localhost:8000
echo.
echo Press any key to close this window...
pause > nul