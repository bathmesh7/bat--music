import cv2
import numpy as np

class EmotionDetector:
    """
    Simplified emotion detector using face detection and basic heuristics
    In production, you'd use a trained model like FER2013
    """
    
    def __init__(self):
        # Load Haar Cascade for face detection
        self.face_cascade = cv2.CascadeClassifier(
            cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
        )
        
        # Emotion labels
        self.emotions = ['happy', 'sad', 'angry', 'surprised', 'neutral', 'calm']
    
    def detect(self, image):
        """
        Detect emotion from image
        Returns: dict with emotion, confidence, and detected faces
        """
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        
        # Detect faces
        faces = self.face_cascade.detectMultiScale(
            gray,
            scaleFactor=1.1,
            minNeighbors=5,
            minSize=(30, 30)
        )
        
        if len(faces) == 0:
            return {
                "emotion": "neutral",
                "confidence": 0.5,
                "faces_detected": 0,
                "all_emotions": {}
            }
        
        # For now, use a simple heuristic
        # In production, use a trained CNN model
        emotion = self._simple_emotion_detection(gray, faces[0])
        
        return {
            "emotion": emotion["primary"],
            "confidence": emotion["confidence"],
            "faces_detected": len(faces),
            "all_emotions": emotion["all_emotions"]
        }
    
    def _simple_emotion_detection(self, gray_image, face):
        """
        Simplified emotion detection 
        In production, replace with trained model
        """
        x, y, w, h = face
        roi = gray_image[y:y+h, x:x+w]
        
        # Calculate brightness (rough proxy for emotion)
        brightness = np.mean(roi)
        
        # Simple heuristic mapping
        if brightness > 150:
            primary = "happy"
            conf = 0.75
        elif brightness < 80:
            primary = "sad"
            conf = 0.70
        else:
            primary = "neutral"
            conf = 0.65
        
        return {
            "primary": primary,
            "confidence": conf,
            "all_emotions": {
                "happy": 0.7 if primary == "happy" else 0.2,
                "sad": 0.7 if primary == "sad" else 0.1,
                "neutral": 0.6 if primary == "neutral" else 0.3,
                "calm": 0.5,
                "energetic": 0.3
            }
        }
