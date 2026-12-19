const fs = require('fs');
const path = require('path');

const OPTOUT_PATH = path.join(__dirname, '..', 'optout.json');
const VIEW_COUNTS_PATH = path.join(__dirname, '..', 'view-counts.json');

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const kvClient = url && token ? require('@vercel/kv').createClient({ url, token }) : null;

function ensureOptOutFile() {
    if (!fs.existsSync(OPTOUT_PATH)) {
        fs.writeFileSync(OPTOUT_PATH, '[]');
    }
}

function loadOptOutList() {
    ensureOptOutFile();
    try {
        return new Set(JSON.parse(fs.readFileSync(OPTOUT_PATH, 'utf8')));
    } catch (e) {
        return new Set();
    }
}

function saveOptOutList(optOutSet) {
    ensureOptOutFile();
    fs.writeFileSync(OPTOUT_PATH, JSON.stringify([...optOutSet], null, 2));
}

function ensureViewCountsFile() {
    if (!fs.existsSync(VIEW_COUNTS_PATH)) {
        fs.writeFileSync(VIEW_COUNTS_PATH, '{}');
    }
}


function loadViewCountsFromFile() {
    ensureViewCountsFile();

    try {
        const data = fs.readFileSync(VIEW_COUNTS_PATH, 'utf8');
        const parsed = JSON.parse(data);
        return typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
        // If file is corrupt or missing, return empty object and recreate
        try {
            fs.writeFileSync(VIEW_COUNTS_PATH, '{}');
        } catch (writeErr) {
            console.warn('❌ Could not recreate view-counts file:', writeErr.message);
        }
        return {};
    }
}

function saveViewCountsToFile(viewCounts) {
    ensureViewCountsFile();
    try {
        fs.writeFileSync(VIEW_COUNTS_PATH, JSON.stringify(viewCounts, null, 2));
    } catch (err) {
        console.warn('❌ Error writing view-counts file:', err.message);
    }
}

// Main functions - for development/testing, use file storage
function getViewCount(slug) {
    return loadViewCountsFromFile()[slug] || 0;
}

function incrementViewCount(slug) {
    const viewCounts = loadViewCountsFromFile();
    const currentCount = Number(viewCounts[slug] || 0);
    const nextCount = (Number.isFinite(currentCount) && currentCount >= 0 ? currentCount : 0) + 1;
    viewCounts[slug] = nextCount;
    saveViewCountsToFile(viewCounts);
    return nextCount;
}

// Keep the hash separate from the legacy JSON string at "view-counts".
const VIEW_HASH = 'profile-views:v2';

async function getViewCountAsync(slug) {
    if (!kvClient) return getViewCount(slug);
    return Number(await kvClient.hget(VIEW_HASH, slug) ?? 0);
}

async function incrementViewCountAsync(slug) {
    if (!kvClient) return incrementViewCount(slug);
    return kvClient.hincrby(VIEW_HASH, slug, 1);
}

module.exports = {
    loadOptOutList,
    saveOptOutList,
    ensureOptOutFile,
    ensureViewCountsFile,
    loadViewCounts: loadViewCountsFromFile,
    saveViewCounts: saveViewCountsToFile,
    getViewCount,
    incrementViewCount,
    // Async versions for route handlers (THESE ARE WHAT GET CALLED IN PRODUCTION)
    getViewCountAsync,
    incrementViewCountAsync
};
