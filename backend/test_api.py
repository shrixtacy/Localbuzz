#!/usr/bin/env python3
"""
Test script for Bhubaneswar Local Guide API
"""

import requests
import json
import time

API_BASE = "http://localhost:8000"

def test_api():
    """Test the API with various local queries"""
    
    print("🧪 Testing Bhubaneswar Local Guide API...")
    print("="*50)
    
    # Test queries that should work (local context)
    local_queries = [
        "Best evening snacks in Bhubaneswar",
        "What does 'Kemiti achanti?' mean?",
        "Where to go near Patia?",
        "Morning food options",
        "What locals eat during summer",
        "Places to visit on rainy day",
        "Teach me Odia phrases"
    ]
    
    # Test queries that should be redirected (non-local)
    non_local_queries = [
        "Best pizza places",
        "McDonald's locations",
        "Chinese restaurants",
        "Italian food"
    ]
    
    print("✅ Testing LOCAL queries (should get authentic responses):")
    print("-" * 30)
    
    for query in local_queries:
        try:
            response = requests.post(
                f"{API_BASE}/api/chat",
                json={"message": query},
                timeout=10
            )
            
            if response.status_code == 200:
                result = response.json()
                print(f"Q: {query}")
                print(f"A: {result['response'][:100]}...")
                print("✅ SUCCESS\n")
            else:
                print(f"❌ FAILED: {query} - Status: {response.status_code}")
                
        except Exception as e:
            print(f"❌ ERROR: {query} - {str(e)}")
    
    print("\n🚫 Testing NON-LOCAL queries (should be redirected):")
    print("-" * 30)
    
    for query in non_local_queries:
        try:
            response = requests.post(
                f"{API_BASE}/api/chat",
                json={"message": query},
                timeout=10
            )
            
            if response.status_code == 200:
                result = response.json()
                if "local" in result['response'].lower() or "bhubaneswar" in result['response'].lower():
                    print(f"Q: {query}")
                    print(f"A: {result['response'][:100]}...")
                    print("✅ CORRECTLY REDIRECTED\n")
                else:
                    print(f"❌ NOT REDIRECTED: {query}")
            else:
                print(f"❌ FAILED: {query} - Status: {response.status_code}")
                
        except Exception as e:
            print(f"❌ ERROR: {query} - {str(e)}")

def test_health():
    """Test health endpoint"""
    try:
        response = requests.get(f"{API_BASE}/health", timeout=5)
        if response.status_code == 200:
            result = response.json()
            print(f"🏥 Health Check: {result}")
            return True
        else:
            print(f"❌ Health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Health check error: {str(e)}")
        return False

if __name__ == "__main__":
    print("🏛️ Bhubaneswar Local Guide API Test Suite")
    print("="*50)
    
    # Test health first
    if test_health():
        print("✅ API is healthy, proceeding with tests...\n")
        test_api()
    else:
        print("❌ API health check failed. Make sure the server is running!")
        print("💡 Start the server with: python start.py")
    
    print("\n" + "="*50)
    print("🏁 Test completed!")