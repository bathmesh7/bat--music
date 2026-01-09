const axios = require('axios');

class YouTubeService {
    constructor() {
        this.apiKey = process.env.YOUTUBE_API_KEY;
        this.baseUrl = 'https://www.googleapis.com/youtube/v3/search';
    }

    async getRecommendations(emotion, language) {
        if (!this.apiKey) {
            console.error('❌ YouTube API Key missing');
            return [];
        }

        const query = `${language || ''} ${emotion} songs`;
        console.log(`🎥 Searching YouTube for: "${query}"`);

        try {
            const response = await axios.get(this.baseUrl, {
                params: {
                    part: 'snippet',
                    maxResults: 10,
                    q: query,
                    type: 'video',
                    videoCategoryId: '10', // Music category
                    key: this.apiKey
                }
            });

            if (!response.data.items || response.data.items.length === 0) {
                console.log('⚠️ No YouTube results found.');
                return [];
            }

            return response.data.items.map(item => ({
                id: item.id.videoId,
                title: item.snippet.title,
                artist: item.snippet.channelTitle,
                album: 'YouTube Video',
                imageUrl: item.snippet.thumbnails.high.url, // High quality thumbnail
                audioUrl: null, // No direct audio, handled by frontend embed
                externalUrl: `https://www.youtube.com/watch?v=${item.id.videoId}`,
                source: 'youtube',
                language: language
            }));

        } catch (error) {
            console.error('❌ YouTube Search Error:', error.message);
            return [];
        }
    }
}

module.exports = new YouTubeService();
