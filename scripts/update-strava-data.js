#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Strava API Configuration
const STRAVA_CONFIG = {
    CLIENT_ID: '169856',
    CLIENT_SECRET: '9a6aa12a35deb458727429b724f64cbe1e7c7a9c'
};

// File paths
const TOKENS_FILE = path.join(__dirname, '../tokens.json');
const DATA_FILE = path.join(__dirname, '../public/strava-data.json');

async function refreshAccessToken(refreshToken) {
    try {
        console.log('Refreshing access token...');
        const fetch = (await import('node-fetch')).default;
        const response = await fetch('https://www.strava.com/oauth/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                client_id: STRAVA_CONFIG.CLIENT_ID,
                client_secret: STRAVA_CONFIG.CLIENT_SECRET,
                refresh_token: refreshToken,
                grant_type: 'refresh_token'
            })
        });

        const data = await response.json();
        
        if (data.access_token) {
            console.log('Token refreshed successfully');
            return {
                access_token: data.access_token,
                refresh_token: data.refresh_token,
                expires_at: new Date().getTime() + data.expires_in * 1000
            };
        } else {
            throw new Error('Failed to refresh token');
        }
    } catch (err) {
        console.error('Token refresh error:', err);
        throw err;
    }
}

async function fetchLatestRun(accessToken) {
    try {
        console.log('Fetching latest run from Strava...');
        const fetch = (await import('node-fetch')).default;
        const response = await fetch('https://www.strava.com/api/v3/athlete/activities?per_page=1&type=Run', {
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch activities: ${response.status} ${response.statusText}`);
        }

        const activities = await response.json();
        
        if (activities.length > 0) {
            const latestRun = activities[0];
            console.log('Latest run found:', latestRun.name);
            return latestRun;
        } else {
            throw new Error('No running activities found');
        }
    } catch (err) {
        console.error('Fetch latest run error:', err);
        throw err;
    }
}

async function updateStravaData() {
    try {
        console.log('Starting Strava data update...');
        
        // Read stored tokens
        let tokens;
        try {
            const tokensData = fs.readFileSync(TOKENS_FILE, 'utf8');
            tokens = JSON.parse(tokensData);
        } catch (err) {
            console.error('No stored tokens found. Please run the setup script first.');
            console.log('Run: node scripts/setup-strava-tokens.js');
            return;
        }

        // Check if token is expired
        if (new Date().getTime() >= tokens.expires_at) {
            console.log('Token expired, refreshing...');
            tokens = await refreshAccessToken(tokens.refresh_token);
            
            // Save updated tokens
            fs.writeFileSync(TOKENS_FILE, JSON.stringify(tokens, null, 2));
        }

        // Fetch latest run
        const latestRun = await fetchLatestRun(tokens.access_token);
        
        // Save the data
        const dataToSave = {
            latestRun,
            lastUpdated: new Date().toISOString(),
            nextUpdate: new Date(Date.now() + 60 * 60 * 1000).toISOString() // Next hour
        };
        
        fs.writeFileSync(DATA_FILE, JSON.stringify(dataToSave, null, 2));
        
        console.log('✅ Strava data updated successfully!');
        console.log('Latest run:', latestRun.name);
        console.log('Data saved to:', DATA_FILE);
        
    } catch (err) {
        console.error('❌ Update failed:', err.message);
        process.exit(1);
    }
}

// Run the update
updateStravaData(); 