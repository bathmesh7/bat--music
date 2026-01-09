import google.generativeai as genai

class GeminiService:
    """
    Service for interacting with Google Gemini API
    """
    
    def __init__(self, api_key):
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel('gemini-2.0-flash-exp')
    
    def generate_mood_questions(self, num_questions=3):
        """
        Generate personalized mood detection questions
        """
        prompt = f"""Generate {num_questions} fun, engaging mood detection questions for a music app.
        
Each question should:
- Be playful and friendly
- Have 4 emoji-based answer options
- Help detect emotional state (happy, sad, energetic, calm, anxious)
- Be quick to answer (not deep or heavy)

Return as JSON array with this exact format:
[
  {{
    "question": "What's your vibe right now?",
    "options": [
      {{"emoji": "🌟", "text": "Sparkling energy!", "emotion": "energetic"}},
      {{"emoji": "😌", "text": "Chill & peaceful", "emotion": "calm"}},
      {{"emoji": "😢", "text": "Feeling a bit down", "emotion": "sad"}},
      {{"emoji": "😊", "text": "Happy & content", "emotion": "happy"}}
    ]
  }}
]

Make it creative and engaging! Return ONLY the JSON array, no other text."""
        
        try:
            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            print(f"Error generating questions: {e}")
            return None
    
    def analyze_multimodal_emotion(self, camera_emotion, text_responses, context=None):
        """
        Combine multiple emotion signals for final determination
        """
        prompt = f"""Analyze the user's emotional state from multiple sources:
        
Camera detected emotion: {camera_emotion}
User's text responses: {text_responses}
Additional context: {context if context else 'None'}

Provide:
- Primary emotion (happy/sad/angry/calm/anxious/excited/energetic)
- Emotion intensity (0.0 to 1.0)
- Confidence score (0.0 to 1.0)
- Brief explanation of reasoning

Return as JSON:
{{
  "emotion": "happy",
  "intensity": 0.85,
  "confidence": 0.92,
  "reasoning": "Camera shows smiling face, user selected energetic options"
}}

Return ONLY the JSON object, no other text."""
        
        try:
            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            print(f"Error analyzing emotion: {e}")
            return None
