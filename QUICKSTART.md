# 🚀 Quick Start - Emotion Music Recommender

## Prerequisites Installed ✅
- Node.js v22.20.0
- Python 3.10.11
- Gemini API Key (configured)

---

## Option 1: One-Click Start (Recommended)

Run the startup script:

```powershell
.\start-all.ps1
```

This will open 3 terminals automatically:
- Backend (port 5000)
- AI Service (port 8000)  
- Frontend (port 3000)

---

## Option 2: Manual Start (3 Terminals)

### Terminal 1 - Backend
```bash
cd backend
npm start
```

### Terminal 2 - AI Service
```bash
cd ai-service
python main.py
```

### Terminal 3 - Frontend
```bash
cd frontend
npm start
```

---

## 🌐 Access the App

Once all services are running, open:
**http://localhost:3000**

You should see the beautiful **Lightning effect home page**! ⚡

---

## ✨ Features to Test

1. **Login Page** - Beautiful Lightning background
2. **Language Selection** - Pick from 8 languages
3. **Singer Preferences** - Select favorite artists
4. **Emotion Detection** - Camera + AI questions
5. **Music Recommendations** - Personalized songs
6. **Karaoke Mode** - Sing along with lyrics
7. **Voice Recording** - Record yourself
8. **Dashboard** - View your mood & recordings

---

## 🔧 Troubleshooting

**Port already in use?**
```bash
# Kill processes on specific ports
npx kill-port 3000 5000 8000
```

**API errors?**
- Check that Gemini API key is set in both .env files
- Both backend/.env and ai-service/.env should have your key

**Frontend won't start?**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## 🎉 Ready to Rock!

Your emotion-based music recommender is ready to go! Enjoy the AI-powered musical journey! 🎵
