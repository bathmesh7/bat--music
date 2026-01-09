const SpotifyWebApi = require('spotify-web-api-node');

class SpotifyService {
    constructor() {
        this.spotifyApi = new SpotifyWebApi({
            clientId: process.env.SPOTIFY_CLIENT_ID,
            clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
        });

        this.tokenExpirationEpoch = 0;
    }

    async authenticate() {
        try {
            const data = await this.spotifyApi.clientCredentialsGrant();
            this.spotifyApi.setAccessToken(data.body['access_token']);
            this.tokenExpirationEpoch = new Date().getTime() / 1000 + data.body['expires_in'] - 300; // Refresh 5 mins early
            console.log('✅ Spotify Connection Established - Token Refreshed');
        } catch (error) {
            console.error('❌ Spotify Authentication Error:', error.message);
        }
    }

    async ensureToken() {
        if (new Date().getTime() / 1000 > this.tokenExpirationEpoch) {
            await this.authenticate();
        }
    }

    async getRecommendations(emotion, language) {
        await this.ensureToken();
        const searchLanguage = language || 'English';
        // Create a strong, specific search query
        // User specifically requested "Tamil Sad Songs" format
        const searchQuery = `${searchLanguage} ${emotion} songs`;

        console.log(`🎵 Searching Spotify for: "${searchQuery}"`);

        try {
            const data = await this.spotifyApi.searchTracks(searchQuery, { limit: 10 });
            const tracks = data.body.tracks.items;

            if (!tracks || tracks.length === 0) {
                console.log('⚠️ No Spotify tracks found, falling back to database.');
                return [];
            }

            return tracks.map(track => ({
                id: track.id,
                title: track.name,
                artist: track.artists.map(a => a.name).join(', '),
                album: track.album.name,
                imageUrl: track.album.images[0]?.url || null, // Safely get first image
                audioUrl: track.preview_url,
                externalUrl: track.external_urls.spotify,
                source: 'spotify',
                language: language // Pass language for lyrics generation later
            }));

        } catch (error) {
            console.error('❌ Spotify Search Error:', error.message);
            return [];
        }
    }
}

module.exports = new SpotifyService();
