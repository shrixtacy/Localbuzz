from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from datetime import datetime
import re

app = FastAPI(title="Bhubaneswar Local Guide API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

# Load the product.md context
def load_context():
    import os
    # Try multiple possible paths for product.md
    possible_paths = [
        '../product.md',
        'product.md', 
        os.path.join('..', 'product.md'),
        os.path.join(os.path.dirname(os.path.dirname(__file__)), 'product.md')
    ]
    
    for path in possible_paths:
        try:
            with open(path, 'r', encoding='utf-8') as file:
                content = file.read()
                print(f"✅ Successfully loaded context from: {path}")
                return content
        except FileNotFoundError:
            continue
    
    print("❌ Context file not found in any expected location")
    return "Context file not found. Please ensure product.md exists."

CONTEXT = load_context()

def get_current_time_context():
    """Get current time and weather context for responses"""
    now = datetime.now()
    hour = now.hour
    
    if 5 <= hour < 10:
        time_period = "morning"
        mood = "fresh and energetic"
    elif 10 <= hour < 16:
        time_period = "afternoon"
        mood = "relaxed"
    elif 16 <= hour < 20:
        time_period = "evening"
        mood = "social and active"
    else:
        time_period = "night"
        mood = "peaceful"
    
    return f"Current time context: It's {time_period} time ({hour}:00), when people are generally {mood}."

def generate_local_response(user_message: str) -> str:
    """Generate authentic local response based on product.md context"""
    
    user_message_lower = user_message.lower()
    
    # Check if user is asking about non-local topics
    non_local_keywords = ['pizza', 'burger', 'mcdonalds', 'kfc', 'dominos', 'chinese', 'italian', 'continental', 'subway', 'starbucks']
    if any(keyword in user_message_lower for keyword in non_local_keywords):
        return """🙏 Bhai, this guide focuses on authentic Bhubaneswar local culture and food! 

Instead of those, let me suggest some amazing local alternatives:
🍛 **Dahibara Aloodum** - Our signature dish, way better than any fast food!
🥘 **Bara Ghuguni** - Crispy and spicy, perfect evening snack
🍚 **Pakhala Bhata** - Traditional fermented rice, cooling and healthy

Ask me about these local treasures - they're what makes Bhubaneswar special! Kemiti lagila suggestion?"""
    
    # Get time context
    time_context = get_current_time_context()
    
    # Food-related queries with detailed responses
    if any(word in user_message_lower for word in ['food', 'eat', 'hungry', 'snack', 'breakfast', 'lunch', 'dinner']):
        
        if any(word in user_message_lower for word in ['morning', 'breakfast']):
            return f"""🌅 **Namaskar bhai! Perfect timing for morning food talk!**

**Traditional Morning Foods:**
🍚 **Pakhala Bhata** - Fermented rice with water, perfect for summer mornings
   📍 Where: Traditional homes, Dalma Restaurant, local dhabas
   💰 Price: ₹40-60 per plate
   🌟 Local Secret: Best with badi chura and saga bhaja

🥣 **Chuda Mix** - Flattened rice with onions, chilies, mustard oil
   📍 Where: Bus stands, railway station, Unit 4 tea stalls
   💰 Price: ₹15-25
   ⏰ Best Time: 6-9 AM when freshly made

🍘 **Bara** - Crispy lentil fritters with green chutney
   📍 Famous Spots: Kalpana Square, Master Canteen
   💰 Price: ₹20-30 for 4 pieces
   🔥 Local Tip: Ask for "taja bara" (fresh bara)

{time_context}

**Cultural Note:** "Sakala re khali pet re kichhi khaiba" (Must eat something on empty stomach in morning)

Want specific area recommendations or cooking tips? 🍳"""

        elif any(word in user_message_lower for word in ['evening', 'snack']):
            return f"""🌆 **Arre bhai! Evening is THE time for street food in Bhubaneswar!**

**Must-Try Evening Champions:**
👑 **Dahibara Aloodum** - The KING of Bhubaneswar street food!
   📍 Best Spots: Master Canteen (Unit 4), Annapurna (Old Town)
   💰 Price: ₹30-50 per plate
   🌟 Secret: Ask for "extra masala" and "thanda dahi"
   ⏰ Perfect Time: 4-8 PM when freshly made

🔥 **Bara Ghuguni** - Perfect combo, very filling
   📍 Where: Saheed Nagar market, college areas
   💰 Price: ₹20-35 per plate
   🥄 Served with: Sliced onions and green chutney

🥔 **Aloo Chop** - Crispy potato cutlets, student favorite
   📍 Popular: Near KIIT, SOA, Unit 4 market
   💰 Price: ₹15-25 per piece

**Local Wisdom:** "Sandhya re dahibara aloodum nahi khaile din incomplete" 
(Day is incomplete without evening dahibara aloodum)

{time_context}

**Pro Tip:** Look for stalls with long queues - that's where locals eat! 
Kemiti lagila suggestion, bhai? 😊"""

        elif 'patia' in user_message_lower:
            return f"""🎓 **Patia - Student Paradise, bhai!**

**Student-Friendly Food Scene:**
🌯 **Rolls & Wraps** - Egg roll, chicken roll, paneer roll
   📍 Where: Near KIIT gate, SOA campus, main road stalls
   💰 Price: ₹25-60 per roll
   ⏰ Best Time: 7-11 PM when students are most active

🥟 **Momos** - Steamed and fried, very popular
   📍 Famous: Momo Point near KIIT, campus food courts
   💰 Price: ₹40-80 per plate
   🌶️ Served with: Spicy red chutney

🍜 **Chinese Food** (Local Indo-Chinese style)
   📍 Popular: Campus restaurants, evening stalls
   💰 Budget: ₹60-120 per dish
   🍛 Favorites: Fried rice, chowmein, manchurian

**Local Student Tip:** "Patia re khana sasta aar pet bhara" (Food in Patia is cheap and filling)

**Late Night Options:** Many stalls open till 11 PM for hungry students!

{time_context}

Want specific restaurant names or directions to any area? 🎒"""

    # Location/place queries with detailed information
    elif any(word in user_message_lower for word in ['place', 'visit', 'go', 'area', 'location', 'temple', 'old town']):
        
        if 'old town' in user_message_lower or 'temple' in user_message_lower:
            return f"""🏛️ **Old Town - The Soul of Bhubaneswar, bhai!**

**Temple Circuit (Must Visit):**
🕉️ **Lingaraj Temple** - 11th century, Lord Shiva temple
   ⏰ Best Time: 4-8 AM for peaceful darshan
   👗 Dress Code: Traditional, cover head and shoulders
   🚫 Note: Non-Hindus can view from platform outside
   🍯 Special: Mahaprasad (blessed food) available

🏛️ **Mukteshwar Temple** - "Gem of Odisha architecture"
   📸 Perfect for: Photography, architecture lovers
   ⏰ Visit: 6-10 AM or 4-7 PM

**Food & Culture:**
🍬 **Traditional Sweets:** Rasagola, Chenna Poda, Kheer Mohana
   📍 Famous Shops: Near Bindusagar Lake, temple vicinity
   💰 Price: ₹20-50 per piece

🥘 **Temple Prasad:** Simple vegetarian meals
   🌟 Experience: Eating blessed food is cultural tradition
   💝 Free: Often distributed during festivals

**Cultural Immersion:**
🚶‍♂️ **Walking Route:** Lingaraj → Bindusagar → Mukteshwar → Local sweet shops
⏱️ **Duration:** 3-4 hours including food stops
👟 **Tip:** Wear comfortable shoes, stone-paved lanes

{time_context}

**Local Saying:** "Bhubaneswar dekhibaku gale Old Town jaiba" (To see Bhubaneswar, you must visit Old Town)

Want specific temple timings or sweet shop recommendations? 🙏"""

        elif 'peaceful' in user_message_lower or 'quiet' in user_message_lower:
            return f"""🕊️ **Peaceful Places in Bhubaneswar, bhai:**

**Spiritual & Serene:**
🏔️ **Dhauli Peace Pagoda**
   🌅 Best Time: 6-10 AM or 4-6 PM (avoid afternoon heat)
   🧘‍♂️ Perfect for: Meditation, peace, historical reflection
   📚 History: Where Emperor Ashoka embraced Buddhism
   🥥 Food: Simple snacks, coconut water, carry your own water

🏛️ **Khandagiri & Udayagiri Caves**
   🕰️ Best Time: Early morning (6-9 AM)
   🏺 Experience: 2000-year-old Jain caves, archaeological wonder
   🚶‍♂️ Activity: Light trekking, cave exploration
   💧 Tip: Carry water, limited food options

**Nature & Tranquility:**
🌳 **Ekamra Kanan Botanical Garden**
   🌺 Perfect for: Nature walks, bird watching
   ⏰ Timing: 6 AM - 6 PM
   🍃 Peaceful spots: Rose garden, cactus garden

🦚 **Nandankanan (Early Morning)**
   🌄 Best Time: 8-11 AM when animals are active
   🤫 Quiet zones: Botanical sections, lake areas

{time_context}

**Local Wisdom:** "Shanti paiba hele prakruti pase jaa" (To find peace, go close to nature)

Want directions or specific meditation spots? 🧘‍♀️"""

        elif 'rainy' in user_message_lower or 'monsoon' in user_message_lower:
            return f"""🌧️ **Monsoon Magic in Bhubaneswar, bhai!**

**Rainy Day Food Specials:**
☕ **Pakoda & Tea Combo** - Perfect monsoon comfort food
   📍 Where: Any tea stall, especially Unit 4, Saheed Nagar
   💰 Price: ₹20-40 per plate with tea
   🌶️ Types: Onion, potato, mixed vegetable pakodas

🍲 **Khichdi** - Ultimate comfort food during rains
   📍 Best: Home-style at local dhabas, Dalma Restaurant
   🥄 Served with: Ghee, pickle, papad
   💝 Cultural: "Barsha re khichdi" (Khichdi during rains) is tradition

**Indoor Activities:**
🛍️ **Covered Markets:** Unit 4 market, Saheed Nagar shopping
🎬 **Movie Theaters:** INOX, Cinepolis for rainy day entertainment
☕ **Cafes:** Cozy spots in malls, perfect for monsoon mood

**Monsoon Food Safety:**
✅ **Safe Options:** Hot tea, fresh pakodas, indoor restaurants
❌ **Avoid:** Open street food stalls, uncovered vendors
💡 **Local Tip:** "Barsha re garam khana, thanda paani" (Hot food, cold water during rains)

{time_context}

**Monsoon Saying:** "Barsha re pakoda aar cha, mana bhala lage" (Pakoda and tea in rain makes heart happy)

Want specific indoor food spots or monsoon recipes? ☔"""

    # Language/culture queries with comprehensive information
    elif any(word in user_message_lower for word in ['odia', 'language', 'phrase', 'slang', 'culture', 'local', 'greeting']):
        return f"""🗣️ **Learn Odia Like a Local, bhai!**

**Essential Daily Phrases:**
🙏 **Greetings:**
- "Namaskar" - Universal respectful greeting
- "Kemiti achanti?" - How are you? (formal/elder)
- "Kemiti acha?" - How are you? (informal/friends)
- "Bhala achhi" - I am fine

🍽️ **Food-Related (Very Useful!):**
- "Bhai, ete kana?" - Brother, what's available here?
- "Kete taka?" - How much money?
- "Bahut mittha" - Very tasty/sweet
- "Thanda kara" - Make it cold (for drinks)
- "Jaldi kara" - Make it quickly
- "Aro diantu" - Give some more

👥 **Addressing People:**
- "Bhai" - Brother (for males, any age)
- "Bou" - Sister-in-law (for married women, respectful)
- "Nana" - Grandfather (for elderly men, very respectful)
- "Nani" - Grandmother (for elderly women, very respectful)

**Cultural Behaviors:**
🙏 **Respect Gestures:**
- Touch feet of elders for blessings
- Use both hands while giving/receiving
- Remove shoes in homes and temples

🍚 **Food Etiquette:**
- Eat with right hand only
- Never waste food - "Anna he Brahma" (Food is God)
- Offer food to guests first

**Local Expressions:**
- "Chaliba" - Let's go
- "Thik ache" - It's okay/alright
- "Dekha haba" - Will see/meet later
- "Bhala lagila" - Liked it very much

{time_context}

**Cultural Wisdom:** "Odia bhasa sikhibu, mana ra katha janiba" (Learn Odia language, understand the heart's feelings)

Want pronunciation tips or more cultural customs? 🎭"""

    # Weather-based queries
    elif any(word in user_message_lower for word in ['summer', 'hot', 'cool', 'winter', 'cold', 'weather']):
        if 'summer' in user_message_lower or 'hot' in user_message_lower:
            return f"""☀️ **Summer Survival Guide for Bhubaneswar, bhai!**

**Cooling Foods (Must-Have):**
🥭 **Pana** - Raw mango drink with jaggery and spices
   📍 Where: Street vendors, traditional homes
   💰 Price: ₹15-25 per glass
   🌟 Benefits: Prevents heat stroke, very cooling

🥛 **Lassi in Earthen Pots** - Extra cooling effect
   📍 Famous: Old Town vendors, Unit 4 juice centers
   💰 Price: ₹20-40 per glass
   🏺 Special: Clay pot adds natural cooling

🍚 **Chuda Dahi** - Flattened rice with yogurt and jaggery
   🥄 Perfect: Light lunch during hot afternoons
   🏠 Best: Homemade or traditional restaurants

**Summer Timing Strategy:**
🌅 **Early Morning (5-8 AM):** Temple visits, fresh market shopping
🌇 **Late Evening (6-9 PM):** Street food, outdoor activities
🏠 **Afternoon (12-4 PM):** Stay indoors, rest time

**Local Summer Wisdom:**
💡 "Garam din re thanda khana, thanda paani" (Cold food and water in hot days)
🌴 "Sakala re bahar, dupura re ghar" (Outside in morning, home in afternoon)

{time_context}

**Cooling Spots:** Dhauli (morning), Nandankanan (early morning), indoor malls (afternoon)

Stay cool, bhai! Need specific cooling recipes or places? 🧊"""

    # Default comprehensive response
    else:
        return f"""🙏 **Namaskar bhai! Welcome to authentic Bhubaneswar!**

I'm your local guide with deep knowledge of our Temple City. Ask me about:

🍛 **Local Food Specialties:**
- Dahibara Aloodum, Bara Ghuguni, Pakhala Bhata
- Area-specific recommendations (Unit 4, Patia, Old Town)
- Time-based food suggestions (morning vs evening)

🏛️ **Cultural Places:**
- Temple circuits, Old Town heritage walks
- Peaceful spots, historical sites
- Local festivals and traditions

🗣️ **Odia Language & Culture:**
- Essential phrases for daily use
- Cultural etiquette and customs
- Local expressions and slang

🌦️ **Weather-Based Suggestions:**
- Summer cooling foods and places
- Monsoon comfort foods and activities
- Seasonal specialties and timing

**Local Tip:** Be specific about what you want - food, places, culture, or language help!

{time_context}

**Examples to try:**
- "Best street food near Unit 4"
- "Teach me Odia greetings"
- "Where to go during monsoon?"
- "Morning food options in Old Town"

Kemiti help kariba? What would you like to explore about our beautiful Bhubaneswar? 🏛️✨"""

@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        if not request.message.strip():
            raise HTTPException(status_code=400, detail="Message cannot be empty")
        
        response = generate_local_response(request.message)
        return ChatResponse(response=response)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing request: {str(e)}")

@app.get("/")
async def root():
    return {"message": "Bhubaneswar Local Guide API is running!"}

@app.get("/health")
async def health():
    return {"status": "healthy", "context_loaded": len(CONTEXT) > 0}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)