const express = require('express');
const router = express.Router();
const musicDatabase = require('../data/music-database.json');
const { generateMusicRecommendations } = require('../services/geminiMusic');
const spotifyService = require('../services/spotifyService');
const youtubeService = require('../services/youtubeService');

// Get music recommendations based on emotion
router.get('/recommend', async (req, res) => {
    const { emotion, language, singers } = req.query;

    if (!emotion) {
        return res.status(400).json({ error: 'Emotion parameter is required' });
    }

    try {
        console.log(`[DEBUG] Received request - Emotion: ${emotion}, Language: ${language}, Singers: ${singers}`);

        // 1. Try Spotify (Primary)
        let songs = [];
        try {
            console.log(`Searching Spotify...`);
            songs = await spotifyService.getRecommendations(emotion, language);
        } catch (err) {
            console.error("Spotify failed:", err.message);
        }

        // 2. Fallback to YouTube (Secondary - Very Reliable for specific languages)
        if (songs.length === 0) {
            console.log("Spotify empty. Exploring YouTube...");
            try {
                songs = await youtubeService.getRecommendations(emotion, language);
            } catch (err) {
                console.error("YouTube failed:", err.message);
            }
        }

        // 3. Fallback to AI/Database
        if (songs.length === 0) {
            console.log("External services failed. Using Gemini/DB...");
            const aiRecommendations = await generateMusicRecommendations(emotion, language, singers);
            if (aiRecommendations && aiRecommendations.songs) {
                songs = aiRecommendations.songs;
            }
        }

        // Return whatever we have
        res.json({
            success: true,
            source: songs.length > 0 ? (songs[0].source || 'Mixed') : 'None',
            emotion,
            count: songs.length,
            songs: songs
        });

    } catch (error) {
        console.error("Recommendation Error:", error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get lyrics for a specific song (Local DB or AI Generated)
router.get('/lyrics/:songId', async (req, res) => {
    const { songId } = req.params;
    const { title, artist, language } = req.query; // Pass metadata for AI generation if needed

    // 1. Try Local Database
    const song = musicDatabase.songs.find(s => s.id === songId);
    if (song) {
        return res.json({
            success: true,
            song: {
                id: song.id,
                title: song.title,
                artist: song.artist,
                lyrics: song.lyrics // Ensure DB has native script or handle mixed
            }
        });
    }

    // 2. If not in DB (e.g. Spotify), use AI to generate/fetch lyrics
    if (title && artist) {
        try {
            console.log(`Fetching lyrics for ${title} by ${artist} using AI...`);
            // Use Gemini to get lyrics in NATIVE SCRIPT
            const { GoogleGenerativeAI } = require("@google/generative-ai");
            const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
            const model = genAI.getGenerativeModel({ model: "gemini-pro" });

            const prompt = `
                Provide the lyrics for the song "${title}" by "${artist}".
                
                USER LANGUAGE: "${language || 'English'}"

                CRITICAL GUIDELINES:
                1. IF Language is 'ta' or 'Tamil': Provide lyrics in TAMIL SCRIPT (தமிழ்).
                2. IF Language is 'hi' or 'Hindi': Provide lyrics in DEVANAGARI (देवनागरी).
                3. IF Language is 'ko' or 'Korean': Provide lyrics in HANGUL (한글).
                4. IF Language is 'ml' or 'Malayalam': Provide lyrics in MALAYALAM SCRIPT.
                5. OTHERWISE: Provide lyrics in the original language of the song.
                
                Do NOT provide English transliteration/Romaji.
                Return ONLY the lyrics.
            `;

            const result = await model.generateContent(prompt);
            const lyrics = result.response.text();

            return res.json({
                success: true,
                song: {
                    id: songId,
                    title,
                    artist,
                    lyrics: lyrics
                }
            });

        } catch (error) {
            console.error("AI Lyrics Error:", error);
            // Fallthrough to error
        }
    }

    return res.status(404).json({ error: 'Song/Lyrics not found' });
});

// Search songs
router.get('/search', (req, res) => {
    const { q } = req.query;

    if (!q) {
        return res.status(400).json({ error: 'Search query is required' });
    }

    const results = musicDatabase.songs.filter(song =>
        song.title.toLowerCase().includes(q.toLowerCase()) ||
        song.artist.toLowerCase().includes(q.toLowerCase())
    );

    res.json({
        success: true,
        count: results.length,
        songs: results
    });
});

module.exports = router;
