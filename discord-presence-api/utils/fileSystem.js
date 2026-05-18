const fs = require('fs');
const path = require('path');

const OPTOUT_PATH = path.join(__dirname, '..', 'optout.json');
const VIEW_COUNTS_PATH = path.join(__dirname, '..', 'view-counts.json');

// Check if running in Vercel environment
const isVercel = process.env.VERCEL === '1' || process.env.VERCEL_ENV !== undefined;
let kvClient = null;

// Initialize Vercel KV if credentials are available
if (isVercel && process.env.KV_URL && process.env.KV_TOKEN) {
    try {
        const { VercelKV } = require('@vercel/kv');
        kvClient = new VercelKV({
            url: process.env.KV_URL,
            token: process.env.KV_TOKEN
        });
        console.info('🔧 Vercel KV client initialized');
    } catch (err) {
        console.warn('❌ Failed to initialize Vercel KV:', err.message);
        kvClient = null;
    }
} else {
    if (isVercel) {
        console.debug('🔧 Vercel detected but KV credentials not found');
    }
}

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

async function loadViewCountsFromKV() {
    if (!kvClient) {
        throw new Error('KV client not initialized');
    }

    try {
        const data = await kvClient.get('view-counts');
        return data !== null ? data : {};
    } catch (err) {
        console.warn('❌ Error reading from KV:', err.message);
        throw err;
    }
}

async function saveViewCountsToKV(viewCounts) {
    if (!kvClient) {
        throw new Error('KV client not initialized');
    }

    try {
        await kvClient.set('view-counts', viewCounts);
    } catch (err) {
        console.warn('❌ Error writing to KV:', err.message);
        throw err;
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

// Async versions for use in async route handlers - THESE ARE THE ONES THAT WILL USE KV IN PRODUCTION
async function getViewCountAsync(slug) {
    // Prefer KV if available
    if (isVercel && kvClient) {
        try {
            const count = await getViewCountFromKV(slug);
            console.debug(`🔓 getViewCountAsync: KV returned ${count} for ${slug}`);
            return count;
        } catch (err) {
            console.warn('⚠️ KV read failed, falling back to file storage:', err.message);
            // Fall through to file storage
        }
    }

    // File storage fallback
    const count = getViewCount(slug);
    console.debug(`💾 getViewCountAsync: File storage returned ${count} for ${slug}`);
    return count;
}

async function incrementViewCountAsync(slug) {
    // Prefer KV if available
    if (isVercel && kvClient) {
        try {
            const count = await incrementViewCountFromKV(slug);
            console.debug(`🔓 incrementViewCountAsync: KV returned ${count} for ${slug}`);
            return count;
        } catch (err) {
            console.warn('⚠️ KV write failed, falling back to file storage:', err.message);
            // Fall through to file storage
        }
    }

    // File storage fallback
    const count = incrementViewCount(slug);
    console.debug(`💾 incrementViewCountAsync: File storage returned ${count} for ${slug}`);
    return count;
}

// Internal async KV implementations
async function getViewCountFromKV(slug) {
    if (!kvClient) {
        throw new Error('KV client not initialized');
    }

    const viewCounts = await loadViewCountsFromKV();
    const count = Number(viewCounts[slug] || 0);
    return Number.isFinite(count) && count >= 0 ? count : 0;
}

async function incrementViewCountFromKV(slug) {
    if (!kvClient) {
        throw new Error('KV client not initialized');
    }

    const viewCounts = await loadViewCountsFromKV();
    const currentCount = Number(viewCounts[slug] || 0);
    const nextCount = (Number.isFinite(currentCount) && currentCount >= 0 ? currentCount : 0) + 1;
    viewCounts[slug] = nextCount;
    await saveViewCountsToKV(viewCounts);
    return nextCount;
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
