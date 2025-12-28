# Bhubaneswar Local Guide 🏛️

An authentic AI-powered local guide for Bhubaneswar, Odisha that understands local culture, food, places, and daily nuances.

## 🎯 Features

- **Local Food Recommender**: Authentic street food suggestions based on time and location
- **Slang & Culture Translator**: Learn Odia phrases and local customs
- **Mood-Based Suggestions**: Get recommendations based on weather, time, and preferences
- **Strict Context Enforcement**: Responses only from local knowledge, no generic travel advice

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Python 3.8+
- npm or yarn

### Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Start the API server
python main.py
```

### Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

## 🏗️ Project Structure

```
bhubaneswar-local-guide/
├── app/                    # Next.js frontend
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── backend/               # Python FastAPI backend
│   ├── main.py
│   └── requirements.txt
├── .kiro/                 # Kiro configuration
│   └── steering/
├── product.md             # Local knowledge base
└── README.md
```

## 🧠 Core Knowledge Base

The AI relies exclusively on `product.md` which contains:
- Local street foods and specialties
- Famous areas and landmarks
- Odia phrases and cultural behaviors
- Time-based and weather-influenced recommendations
- Local do's and don'ts

## 🎨 UI Features

- **Responsive Design**: Works on desktop and mobile
- **Quick Actions**: Pre-defined buttons for common queries
- **Real-time Chat**: Smooth messaging with typing indicators
- **Bhubaneswar Theme**: Custom color scheme inspired by local culture

## 🔧 Technical Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Python FastAPI, Pydantic
- **Styling**: Custom Bhubaneswar color palette
- **Icons**: Lucide React

## 📱 Sample Queries

Try asking:
- "Best evening snacks near Patia"
- "What does 'Kemiti achanti?' mean?"
- "Where to go on a rainy day?"
- "Morning food options in Old Town"

## 🚫 Context Enforcement

The guide politely redirects non-local queries:
- Pizza places → Local alternatives like Bara Ghuguni
- Generic travel → Specific Bhubaneswar recommendations
- Outside topics → Local culture focus

## 🛠️ Development

### Adding New Local Knowledge
Edit `product.md` to add new:
- Food items and locations
- Cultural practices
- Local phrases
- Area-specific information

### Customizing Responses
Modify `backend/main.py` to adjust:
- Response patterns
- Time-based logic
- Cultural context integration

## 📄 License

This project is created for the AI for Bharat challenge - Week 5: The Local Guide.

---

**Namaskar!** Welcome to authentic Bhubaneswar! 🙏