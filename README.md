# 💰 AI Expense Tracker

A full-stack expense tracking application that uses AI to automatically parse and categorize expenses from natural language input.

**Built with:** React Native, Expo, Node.js, Express, TypeScript, SQLite

---

## 🎯 Features

✅ **Natural Language Processing** - Add expenses using plain English
✅ **AI-Powered Categorization** - Automatically categorizes expenses
✅ **Real-time Expense Tracking** - View all expenses in real-time
✅ **Delete Functionality** - Remove expenses with confirmation
✅ **Pull-to-Refresh** - Manually refresh the expense list
✅ **Beautiful UI** - Clean, modern interface with category emojis
✅ **Full TypeScript** - Type-safe codebase

---

## 🛠️ Tech Stack

### **Mobile App**
- React Native
- Expo
- TypeScript
- Axios (HTTP Client)
- React Native FlatList & ScrollView

### **Backend API**
- Node.js
- Express.js
- TypeScript
- Better-sqlite3
- Axios (for AI API calls)
- CORS middleware

### **Database**
- SQLite (better-sqlite3)

### **AI Integration**
- Groq API (FastAPI LLM)
- Support for OpenAI / Gemini

---

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- A Groq API key (free at https://console.groq.com)

---

## 🚀 Quick Start

### Step 1: Backend Setup

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and add your Groq API key:

```bash
cp .env.example .env
```

Edit `.env` and set your API key:
```
AI_API_KEY=your_groq_api_key_here
AI_API_PROVIDER=groq
```

Run the backend server:

```bash
npm start
```

You should see:
```
🚀 Server running on http://localhost:3000
```

---

### Step 2: Mobile App Setup

```bash
cd mobile
npm install
```

Create `.env` file with API URL (or use default):

```bash
cat > .env << EOF
EXPO_PUBLIC_API_URL=http://localhost:3000
EOF
```

Start the Expo development server:

```bash
npm start
```

Scan the QR code with **Expo Go app** (iOS/Android) to preview the app.

---

## 📁 Project Structure

```
ai-expense-tracker/
├── backend/
│   ├── src/
│   │   ├── database/
│   │   │   └── db.ts                 # SQLite connection & CRUD
│   │   ├── services/
│   │   │   ├── aiService.ts          # AI parsing service
│   │   │   └── expenseService.ts     # Business logic
│   │   ├── routes/
│   │   │   └── expenseRoutes.ts      # API endpoints
│   │   └── index.ts                  # Express app setup
│   ├── .env                          # API keys (not committed)
│   ├── .env.example                  # Template for .env
│   ├── package.json
│   └── tsconfig.json
│
├── mobile/
│   ├── src/
│   │   ├── types/
│   │   │   └── expense.ts            # TypeScript interfaces
│   │   ├── services/
│   │   │   └── apiService.ts         # HTTP client for backend
│   │   ├── components/
│   │   │   ├── ExpenseInput.tsx      # Text input + Add button
│   │   │   ├── ExpenseItem.tsx       # Single expense card
│   │   │   ├── ExpenseList.tsx       # FlatList of expenses
│   │   │   └── ExpenseSuccess.tsx    # Success notification
│   │   └── screens/
│   │       └── ExpenseTrackerScreen.tsx  # Main app screen
│   ├── app/(tabs)/
│   │   └── index.tsx                 # Expo Router main page
│   ├── .env                          # API URL
│   ├── app.json                      # Expo configuration
│   ├── package.json
│   └── tsconfig.json
│
└── README.md (this file)
```

---

## 🔌 API Endpoints

### Health Check
```
GET /api/health
```

### Add Expense
```
POST /api/expenses
Content-Type: application/json

Request:
{
  "input": "Spent 850 on lunch at Taj Hotel"
}

Response (201):
{
  "success": true,
  "expense": {
    "id": 1,
    "amount": 850,
    "currency": "INR",
    "category": "Food & Dining",
    "description": "Lunch at Taj Hotel",
    "merchant": "Taj Hotel",
    "original_input": "Spent 850 on lunch at Taj Hotel",
    "created_at": "2025-01-20T10:30:00Z"
  }
}
```

### Get All Expenses
```
GET /api/expenses

Response (200):
{
  "success": true,
  "expenses": [
    { ... },
    { ... }
  ]
}
```

### Delete Expense
```
DELETE /api/expenses/:id

Response (200):
{
  "success": true,
  "message": "Expense deleted successfully"
}
```

---

## 🤖 AI Categorization

The app supports these categories:

| Category | Emoji | Examples |
|----------|-------|----------|
| Food & Dining | 🍔 | Restaurants, cafes, groceries |
| Transport | 🚗 | Uber, taxi, fuel, parking |
| Shopping | 🛒 | Clothes, electronics, online stores |
| Entertainment | 📺 | Movies, streaming, games |
| Bills & Utilities | 📄 | Electric, water, internet, phone |
| Health | 💊 | Medicine, doctor, gym |
| Travel | ✈️ | Flights, hotels, tours |
| Other | 📦 | Anything else |

---

## 🧪 Testing the Application

### Test Cases

1. **Add Simple Expense**
   - Input: "Spent 500 on coffee"
   - Expected: ₹500, Food & Dining category

2. **Add Expense with Merchant**
   - Input: "uber to airport 450"
   - Expected: ₹450, Transport, merchant: Uber

3. **Add Entertainment Expense**
   - Input: "Netflix subscription 649"
   - Expected: ₹649, Entertainment, merchant: Netflix

4. **Error Case - No Amount**
   - Input: "coffee"
   - Expected: Error message shown

5. **Refresh List**
   - Pull down on expense list
   - Expected: List refreshes, spinner shows briefly

6. **Delete Expense**
   - Tap delete icon on any expense
   - Confirm in alert
   - Expected: Expense removed from list

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Make sure port 3000 is free
lsof -i :3000
# Kill process if needed
kill -9 <PID>
```

### Mobile can't connect to backend
- Check that backend is running: `curl http://localhost:3000/api/health`
- Update `.env` in mobile folder with correct API URL
- On iOS simulator, `localhost` works fine
- On Android emulator, use `10.0.2.2` instead of `localhost`

### Database errors
```bash
# Clear old database
rm backend/data/expenses.db
# Restart backend - DB will recreate
```

### AI API errors
- Verify API key in `.env`
- Check Groq quota at https://console.groq.com/keys
- Test with a simple curl request:
```bash
curl -X POST http://localhost:3000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"input": "spent 100"}'
```

---

## 📝 Environment Variables

### Backend (`.env`)
```
PORT=3000
NODE_ENV=development
AI_API_KEY=your_key_here
AI_API_PROVIDER=groq  # Options: groq, openai
```

### Mobile (`.env`)
```
EXPO_PUBLIC_API_URL=http://localhost:3000
```

---

## 🚀 Deployment

### Backend Deployment (Heroku, Render, Fly.io, etc.)

1. Set environment variables in deployment platform
2. Build: `npm run build`
3. Start: `npm start`
4. Database will auto-initialize in `/data/expenses.db`

### Mobile Deployment

**iOS:**
```bash
eas build --platform ios
```

**Android:**
```bash
eas build --platform android
```

---

## 📱 App Flow

```
User Interface (React Native)
         ↓
     [Input Text] → App Screen
         ↓
     [Add Button]
         ↓
    HTTP POST /api/expenses
         ↓
Backend (Node.js + Express)
         ↓
    AI Service (Groq API)
         ↓
   {"amount": 850, "category": "Food & Dining", ...}
         ↓
    Database (SQLite)
    CREATE expense
         ↓
    Return expense to mobile
         ↓
  Show success card + add to list
```

---

## 🎨 UI Components

### ExpenseTrackerScreen
Main container component with state management

### ExpenseInput
Text input + Add button with loading state

### ExpenseList
FlatList with pull-to-refresh support

### ExpenseItem
Individual expense card with delete button

### SuccessCard
Toast-like success notification (3 second animation)

---

## 🔄 Development Workflow

1. **Start Backend**
   ```bash
   cd backend && npm run dev
   ```

2. **Start Mobile**
   ```bash
   cd mobile && npm start
   ```

3. **Make Changes**
   - Edit code in your IDE
   - Mobile app hot-reloads automatically
   - Backend auto-restarts with ts-node

4. **Push to Git**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   git push
   ```

---

## 📚 Learning Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Express.js Guide](https://expressjs.com/)
- [better-sqlite3](https://github.com/WiseLibs/better-sqlite3)
- [Groq API Docs](https://console.groq.com/docs)

---

## 💡 Future Enhancements

- [ ] Edit expense functionality
- [ ] Expense filtering by date/category
- [ ] Monthly statistics dashboard
- [ ] Budget goals & alerts
- [ ] Multiple user accounts
- [ ] Cloud sync (Firebase)
- [ ] Offline support (AsyncStorage)
- [ ] Unit & integration tests

---

## 📄 License

MIT License - Feel free to use this project for personal or commercial use.

---

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a PR with a clear description

---

## 📧 Questions?

Found an issue? Create a GitHub issue or reach out directly.

Happy tracking! 💰
