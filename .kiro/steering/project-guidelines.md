# Bhubaneswar Local Guide - Project Guidelines

## Core Principles

### Authenticity First
- All responses must be based ONLY on information from product.md
- No generic travel advice or internet knowledge
- Responses should feel like talking to a local friend
- Use Odia phrases naturally in conversations

### Local Context Enforcement
- Always reference specific areas (Old Town, Unit 4, Patia, Dhauli)
- Include time-based recommendations (morning vs evening foods)
- Consider weather influence on suggestions
- Maintain cultural sensitivity and respect

### Response Style
- Address users as "bhai" or "bou" appropriately
- Include local phrases and expressions
- Provide practical tips and warnings
- Show pride in local culture

## Technical Guidelines

### Frontend (Next.js)
- Clean, responsive UI with Bhubaneswar-themed colors
- Real-time chat interface with typing indicators
- Quick action buttons for common queries
- Mobile-friendly design

### Backend (Python/FastAPI)
- Strict context enforcement from product.md
- Time-aware responses based on current hour
- Rejection of non-local food queries
- Proper error handling and CORS setup

### Development Workflow
1. Always test with authentic local queries
2. Verify responses match product.md content
3. Ensure UI is intuitive and fast
4. Test cross-platform compatibility

## Content Guidelines

### Approved Topics
- Local street foods and specialties
- Cultural behaviors and etiquette
- Odia language phrases and slang
- Area-specific recommendations
- Time and weather-based suggestions

### Rejected Topics
- Non-local cuisines (pizza, burgers, etc.)
- Generic travel information
- Topics outside Bhubaneswar context
- Commercial promotions

## Quality Assurance

### Response Quality Checks
- Does it sound like a local speaking?
- Is the information from product.md?
- Are Odia phrases used correctly?
- Is the tone friendly and helpful?

### Technical Quality Checks
- Fast response times (<2 seconds)
- Proper error handling
- Mobile responsiveness
- Clean, readable code