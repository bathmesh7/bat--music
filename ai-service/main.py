from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import cv2
import numpy as np
from PIL import Image
import io
from emotion_detector import EmotionDetector
from gemini_service import GeminiService
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Emotion Detection AI Service")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
emotion_detector = EmotionDetector()
gemini_service = GeminiService(api_key=os.getenv('GEMINI_API_KEY'))

@app.get("/")
async def root():
    return {"message": "🤖 Emotion Detection AI Service is running!"}

@app.post("/detect-emotion")
async def detect_emotion(file: UploadFile = File(...)):
    """
    Detect emotion from uploaded image
    """
    try:
        # Read image
        contents = await file.read()
        image = Image.open(io.BytesIO(contents))
        image_np = np.array(image)
        
        # Convert RGB to BGR for OpenCV
        if len(image_np.shape) == 3 and image_np.shape[2] == 3:
            image_np = cv2.cvtColor(image_np, cv2.COLOR_RGB2BGR)
        
        # Detect emotion
        result = emotion_detector.detect(image_np)
        
        return {
            "success": True,
            "emotion": result["emotion"],
            "confidence": result["confidence"],
            "all_emotions": result.get("all_emotions", {})
        }
    except Exception as e:
        return {
            "success": False,
            "error": str(e),
            "emotion": "neutral",
            "confidence": 0.5
        }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "emotion-ai"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
