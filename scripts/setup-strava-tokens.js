#!/usr/bin/env node

/**
 * Strava Token Setup Script
 * 
 * This script gets the initial access and refresh tokens needed for the weekly update script.
 * Usage: node scripts/setup-strava-tokens.js
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Strava API Configuration
const STRAVA_CONFIG = {
    CLIENT_ID: '169856',
    CLIENT_SECRET: '9a6aa12a35deb458727429b724f64cbe1e7c7a9c'
};

const TOKENS_FILE = path.join(__dirname, '../tokens.json');

async function exchangeCodeForToken(code) {
    try {
        console.log('Exchanging authorization code for access token...');
        const fetch = (await import('node-fetch')).default;
        const response = await fetch('https://www.strava.com/oauth/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                client_id: STRAVA_CONFIG.CLIENT_ID,
                client_secret: STRAVA_CONFIG.CLIENT_SECRET,
                code: code,
                grant_type: 'authorization_code'
            })
        });

        const data = await response.json();
        
        if (data.access_token) {
            console.log('Token exchange successful!');
            return {
                access_token: data.access_token,
                refresh_token: data.refresh_token,
                expires_at: new Date().getTime() + data.expires_in * 1000
            };
        } else {
            throw new Error('Failed to get access token');
        }
    } catch (err) {
        console.error('Token exchange error:', err);
        throw err;
    }
}

function question(prompt) {
    return new Promise((resolve) => {
        rl.question(prompt, resolve);
    });
}

async function setupTokens() {
    try {
        console.log('🚀 Strava Token Setup');
        console.log('=====================\n');
        
        console.log('1. Go to this URL in your browser:');
        console.log(`https://www.strava.com/oauth/authorize?client_id=${STRAVA_CONFIG.CLIENT_ID}&redirect_uri=http://localhost&response_type=code&scope=read,activity:read_all`);
        console.log('\n2. Authorize the application');
        console.log('3. Copy the authorization code from the URL (it will look like: http://localhost?state=&code=YOUR_CODE_HERE)');
        console.log('4. Paste the code below\n');
        
        const code = await question('Enter the authorization code: ');
        
        if (!code || code.trim() === '') {
            console.log('❌ No code provided. Exiting...');
            rl.close();
            return;
        }
        
        console.log('\n🔄 Exchanging code for tokens...');
        const tokens = await exchangeCodeForToken(code.trim());
        
        // Save tokens
        fs.writeFileSync(TOKENS_FILE, JSON.stringify(tokens, null, 2));
        
        console.log('✅ Tokens saved successfully!');
        console.log(`📁 Tokens saved to: ${TOKENS_FILE}`);
        console.log('\n🎉 Setup complete! You can now run the update script.');
        console.log('\nTo test the update script:');
        console.log('node scripts/update-strava-data.js');
        console.log('\nTo set up a cron job (every hour):');
        console.log('0 * * * * cd /path/to/your/project && node scripts/update-strava-data.js');
        
    } catch (err) {
        console.error('❌ Setup failed:', err.message);
    } finally {
        rl.close();
    }
}

setupTokens(); 