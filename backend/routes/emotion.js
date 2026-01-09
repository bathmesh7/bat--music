const express = require('express');
const router = express.Router();
const axios = require('axios');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Generate personalized mood questions using Gemini
router.get('/questions', async (req, res) => {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

        const prompt = `Generate 3 fun, engaging mood detection questions for a music app.
    
Each question should:
- Be playful and friendly
- Have 4 emoji-based answer options
- Help detect emotional state (happy, sad, energetic, calm, anxious)
- Be quick to answer (not deep or heavy)

Return as JSON array:
[
  {
    "question": "What's your vibe right now?",
    "options": [
      {"emoji": "🌟", "text": "Sparkling energy!", "emotion": "energetic"},
      {"emoji": "😌", "text": "Chill & peaceful", "emotion": "calm"},
      {"emoji": "😢", "text": "Feeling a bit down", "emotion": "sad"},
      {"emoji": "😊", "text": "Happy & content", "emotion": "happy"}
    ]
  }
]

Make it creative and engaging!`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();

        // Extract JSON from response
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            const questions = JSON.parse(jsonMatch[0]);
            res.json({ success: true, questions });
        } else {
            // Fallback questions if parsing fails
            res.json({ success: true, questions: getFallbackQuestions() });
        }
    } catch (error) {
        console.error('Error generating questions:', error);
        res.json({ success: true, questions: getFallbackQuestions() });
    }
});

// Analyze user's answers and determine final emotion
router.post('/analyze', (req, res) => {
    const { answers, cameraEmotion } = req.body;

    // Count emotion votes from answers
    const emotionCounts = {};
    answers.forEach(answer => {
        emotionCounts[answer.emotion] = (emotionCounts[answer.emotion] || 0) + 1;
    });

    // Get most common emotion from answers
    const questionEmotion = Object.keys(emotionCounts).reduce((a, b) =>
        emotionCounts[a] > emotionCounts[b] ? a : b
    );

    // Combine camera (40%) and questions (60%)
    let finalEmotion = questionEmotion;
    let confidence = 0.85;

    if (cameraEmotion && cameraEmotion.emotion) {
        // If camera and questions agree, increase confidence
        if (cameraEmotion.emotion === questionEmotion) {
            confidence = 0.95;
        }
        // Otherwise, trust questions more
    }

    res.json({
        success: true,
        result: {
            primaryEmotion: finalEmotion,
            intensity: confidence,
            confidence: confidence,
            sources: {
                camera: cameraEmotion,
                questions: { emotion: questionEmotion, confidence: 0.9 }
            }
        }
    });
});

// Fallback questions if Gemini fails
function getFallbackQuestions() {
    return [
        {
            question: "What's your energy level right now?",
            options: [
                { emoji: "⚡", text: "Super charged!", emotion: "energetic" },
                { emoji: "😌", text: "Calm & peaceful", emotion: "calm" },
                { emoji: "😴", text: "A bit tired", emotion: "sad" },
                { emoji: "😊", text: "Feeling good!", emotion: "happy" }
            ]
        },
        {
            question: "What do you feel like doing?",
            options: [
                { emoji: "💃", text: "Dancing around", emotion: "energetic" },
                { emoji: "🛋️", text: "Chilling out", emotion: "calm" },
                { emoji: "😢", text: "Being alone", emotion: "sad" },
                { emoji: "🎉", text: "Celebrating", emotion: "happy" }
            ]
        },
        {
            question: "Pick a color that matches your mood:",
            options: [
                { emoji: "🔴", text: "Bold red", emotion: "energetic" },
                { emoji: "💙", text: "Calm blue", emotion: "calm" },
                { emoji: "🩶", text: "Soft gray", emotion: "sad" },
                { emoji: "💛", text: "Bright yellow", emotion: "happy" }
            ]
        }
    ];
}

module.exports = router;
