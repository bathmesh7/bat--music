# 🎵 Emotion-Based Music Recommender

A full-stack web application that detects your emotions through camera and interactive questions, then recommends music that matches your mood. Features include karaoke mode with synchronized lyrics and voice recording.

## ✨ Features

- 🎭 **Emotion Detection**: Camera-based facial recognition + AI-powered questions
- 🎵 **Smart Music Recommendations**: Songs matched to your emotional state
- 🎤 **Karaoke Mode**: Synchronized lyrics with real-time highlighting
- 🎙️ **Voice Recording**: Record yourself singing (session-based storage)
- 🌍 **Multi-language Support**: 8+ languages
- 🎸 **Personalized Playlists**: Based on favorite singers
- 📊 **Dashboard**: Track emotions and recordings

## 🛠️ Tech Stack

**Frontend**:
- React.js
- Tailwind CSS
- Framer Motion (animations)
- React Router

**Backend**:
- Node.js + Express
- Google Gemini AI API

**AI Service**:
- Python FastAPI
- OpenCV (face detection)
- Google Gemini API

## 📋 Prerequisites

- Node.js (v18+)
- Python (v3.8+)
- Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))

## 🚀 Setup Instructions

### 1. Clone & Navigate
```bash
cd HACKGO
```

### 2. Backend Setup

```bash
cd backend
npm install

# Create .env file and add your Gemini API key
# GEMINI_API_KEY=your_key_here

npm start
# Server will run on http://localhost:5000
```

### 3. Python AI Service Setup

```bash
cd ai-service
pip install -r requirements.txt

# Create .env file and add your Gemini API key
# GEMINI_API_KEY=your_key_here

python main.py
# Service will run on http://localhost:8000
```

### 4. Frontend Setup

```bash
cd frontend
npm install
npm start
# App will open on http://localhost:3000
```

## 🎬 How to Use

1. **Login**: Enter your name
2. **Select Language**: Choose from 8+ languages
3. **Pick Favorite Singers**: Select your preferred artists
4. **Emotion Detection**: 
   - Allow camera access (or skip)
   - Answer 3 fun animated questions
5. **Get Recommendations**: Browse music matched to your mood
6. **Karaoke Mode**:
   - Click any song to start karaoke
   - See synchronized lyrics
   - Record yourself singing
7. **Dashboard**: View your mood history and recordings

## 🔑 Environment Variables

### Backend (.env)
```
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
AI_SERVICE_URL=http://localhost:8000
```

### AI Service (.env)
```
GEMINI_API_KEY=your_gemini_api_key
```

## 📁 Project Structure

```
HACKGO/
├── backend/              # Node.js Express API
│   ├── routes/          # API endpoints
│   ├── data/            # Music database & singers
│   └── server.js
│
├── ai-service/          # Python FastAPI
│   ├── main.py
│   ├── emotion_detector.py
│   └── gemini_service.py
│
└── frontend/            # React app
    ├── src/
    │   ├── pages/       # Login, Emotion, Karaoke, etc.
    │   ├── components/  # Reusable components
    │   └── services/    # API calls
    └── public/
```

## 🎨 Key Features Explained

### Emotion Detection
- **Camera**: Real-time face detection using WebRTC
- **Questions**: AI-generated mood questions via Gemini
- **Analysis**: Combines camera (40%) + answers (60%)

### Music Matching
- Emotion-to-music mapping (valence, energy, tempo)
- Filters by user preferences (language, singers)
- Returns top 10 personalized recommendations

### Karaoke System
- LRC format lyrics with timestamps
- Auto-scroll and highlight current line
- MediaRecorder API for voice capturing
- SessionStorage for temporary recordings

## 🐛 Troubleshooting

**Camera not working?**
- Check browser permissions for camera access
- Use HTTPS or localhost (required for camera API)

**Gemini API errors?**
- Verify API key is correct in .env files
- Check API quota/limits

**Recording not saving?**
- Allow microphone permissions
- Recordings are session-only (deleted on refresh)

## 🌟 Future Enhancements

- [ ] Real emotion detection model (replace heuristics)
- [ ] Social sharing of recordings
- [ ] Mobile app version
- [ ] More music sources (Spotify API)
- [ ] Collaborative playlists

## 📄 License

MIT License - feel free to use for your projects!

## 🤝 Contributing

Pull requests welcome! For major changes, please open an issue first.

---

Made with ❤️ and 🎵 by [Your Name]
"# bat--music" 
