#!/usr/bin/env python3
"""
Bhubaneswar Local Guide Backend Starter
"""

import uvicorn
import sys
import os

def main():
    """Start the FastAPI server"""
    print("🏛️ Starting Bhubaneswar Local Guide API...")
    print("📍 Serving authentic local knowledge from product.md")
    print("🌐 API will be available at: http://localhost:8000")
    print("📚 API docs at: http://localhost:8000/docs")
    print("\n" + "="*50)
    
    try:
        uvicorn.run(
            "main:app",
            host="0.0.0.0",
            port=8000,
            reload=True,
            log_level="info"
        )
    except KeyboardInterrupt:
        print("\n👋 Shutting down Bhubaneswar Local Guide API...")
        sys.exit(0)
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()