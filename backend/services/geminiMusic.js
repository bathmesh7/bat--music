const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateMusicRecommendations = async (emotion, language, favoriteSingers) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `
                Act as a professional music recommender AI.
                User's detected emotion: "${emotion}"
                Preferred Language: "${language || 'English'}"
                Favorite Singers/Genres: ${JSON.stringify(favoriteSingers || [])}

                Task: Generate a JSON list of 10 real, popular songs that perfectly match this specific emotion AND strictly match the Preferred Language: "${language || 'English'}".

                STRICT RULES:
                1. IF Language is "Tamil", ONLY suggest Tamil songs. NO Hindi, NO English, NO K-Pop.
                2. IF Language is "Hindi", ONLY suggest Hindi songs.
                3. IF Language is "Korean", ONLY suggest K-Pop/Korean songs.
                4. Do NOT include K-Pop, Anime, or Western Pop songs unless the language explicitly matches them.
                5. Ensure the songs are REAL and accurately match the emotion.

                Return ONLY valid JSON in this exact format, no other text:
                {
                    "songs": [
                        {
                            "id": "unique_id_1",
                            "title": "Song Title",
                            "artist": "Artist Name",
                            "genre": "Genre",
                            "emotionTags": ["${emotion}", "related_emotion"],
                            "audioFeatures": {
                                "energy": 0.8,
                                "valence": 0.9
                            },
                            "lyrics": "First few lines of lyrics..."
                        }
                    ]
                }
            `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up markdown code blocks if present
        const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(jsonStr);

    } catch (error) {
        console.error("Gemini AI Music Generation Error:", error);
        return null; // Fallback to local DB if AI fails
    }
};

module.exports = { generateMusicRecommendations };
