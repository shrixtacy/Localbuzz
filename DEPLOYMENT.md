# Deployment Guide - Bhubaneswar Local Guide

## Local Development Setup

### Quick Start (Windows)
```bash
# Run the setup script
scripts\setup.bat

# Start both servers
scripts\start-dev.bat
```

### Manual Setup

#### Frontend (Next.js)
```bash
# Install dependencies
npm install

# Start development server
npm run dev
# Access at: http://localhost:3000
```

#### Backend (Python FastAPI)
```bash
# Navigate to backend
cd backend

# Install dependencies
pip install -r requirements.txt

# Start API server
python start.py
# Access at: http://localhost:8000
# API docs at: http://localhost:8000/docs
```

## Testing

### Backend API Testing
```bash
cd backend
python test_api.py
```

### Manual Testing Queries
Try these authentic local queries:
- "Best evening snacks near Patia"
- "What does 'Kemiti achanti?' mean?"
- "Morning food in Old Town"
- "Places to visit during monsoon"

## Production Deployment

### Frontend (Vercel/Netlify)
```bash
# Build for production
npm run build

# Start production server
npm start
```

### Backend (Railway/Heroku)
```bash
# Ensure requirements.txt is updated
pip freeze > requirements.txt

# Create Procfile for Heroku
echo "web: uvicorn main:app --host=0.0.0.0 --port=$PORT" > Procfile
```

### Environment Variables
```bash
# Frontend (.env.local)
NEXT_PUBLIC_API_URL=http://localhost:8000

# Backend (.env)
PORT=8000
HOST=0.0.0.0
```

## File Structure for Deployment
```
bhubaneswar-local-guide/
├── app/                 # Next.js frontend
├── backend/            # FastAPI backend
├── components/         # React components
├── scripts/           # Setup scripts
├── .kiro/             # Kiro configuration
├── product.md         # CRITICAL: Local knowledge base
├── package.json       # Frontend dependencies
└── README.md          # Documentation
```

## Critical Notes

### Context File (product.md)
- **MUST** be accessible to backend
- Contains all local Bhubaneswar knowledge
- Backend fails gracefully if missing
- Update this file to add new local information

### CORS Configuration
- Backend configured for localhost:3000
- Update CORS origins for production domains
- Ensure API endpoints are accessible

### Performance Optimization
- Frontend: Static generation where possible
- Backend: Response caching for common queries
- Database: Consider adding for user analytics (optional)

## Troubleshooting

### Common Issues
1. **CORS errors**: Check backend CORS configuration
2. **API not found**: Ensure backend is running on port 8000
3. **Context missing**: Verify product.md is accessible
4. **Slow responses**: Check backend processing time

### Debug Commands
```bash
# Check if servers are running
netstat -an | findstr :3000
netstat -an | findstr :8000

# Test API directly
curl http://localhost:8000/health

# Check logs
# Frontend: Check browser console
# Backend: Check terminal output
```

## Monitoring

### Health Checks
- Frontend: Check if page loads
- Backend: GET /health endpoint
- API: POST /api/chat with test message

### Performance Metrics
- Response time < 2 seconds
- UI responsiveness on mobile
- Authentic local responses
- Proper error handling

---

**Ready to deploy authentic Bhubaneswar local knowledge! 🏛️**