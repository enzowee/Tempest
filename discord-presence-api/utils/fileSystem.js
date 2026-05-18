const fs = require('fs');
const path = require('path');

const OPTOUT_PATH = path.join(__dirname, '..', 'optout.json');
const VIEW_COUNTS_PATH = path.join(__dirname, '..', 'view-counts.json');

// Check if running in Vercel environment with KV available
const isVercel = process.env.VERCEL === '1' || process.env.VERCEL_ENV !== undefined;
let kvClient = null;

// Initialize Vercel KV if available
if (isVercel && process.env.KV_URL && process.env.KV_TOKEN) {
    try {
        const { VercelKV } = require('@vercel/kv');
        kvClient = new VercelKV({
            url: process.env.KV_URL,
            token: process.env.KV_TOKEN
        });
    } catch (err) {
        console.warn('Failed to initialize Vercel KV, falling back to file storage:', err.message);
        kvClient = null;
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

    const data = await kvClient.get('view-counts');
    return data || {};
}

async function saveViewCountsToKV(viewCounts) {
    if (!kvClient) {
        throw new Error('KV client not initialized');
    }

    await kvClient.set('view-counts', viewCounts);
}

function loadViewCounts() {
    // Use KV if available, otherwise fall back to file system
    if (isVercel && kvClient) {
        try {
            // Note: This is synchronous for compatibility, but in production
            // you might want to refactor to use async/await throughout
            // For now, we'll fall back to file system for synchronous operation
            // A better approach would be to convert all calls to async
            return loadViewCountsFromFile();
        } catch (err) {
            console.warn('KV read failed, falling back to file system:', err.message);
            return loadViewCountsFromFile();
        }
    }

    return loadViewCountsFromFile();
}

function loadViewCountsFromFile() {
    ensureViewCountsFile();

    try {
        const parsed = JSON.parse(fs.readFileSync(VIEW_COUNTS_PATH, 'utf8'));

        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
            return {};
        }

        return parsed;
    } catch (e) {
        return {};
    }
}

function saveViewCounts(viewCounts) {
    // Use KV if available, otherwise fall back to file system
    if (isVercel && kvClient) {
        try {
            // Note: Same sync/async issue as above
            saveViewCountsToFile(viewCounts);
            return;
        } catch (err) {
            console.warn('KV write failed, falling back to file system:', err.message);
            saveViewCountsToFile(viewCounts);
            return;
        }
    }

    saveViewCountsToFile(viewCounts);
}

function saveViewCountsToFile(viewCounts) {
    ensureViewCountsFile();
    fs.writeFileSync(VIEW_COUNTS_PATH, JSON.stringify(viewCounts, null, 2));
}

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

function getViewCount(slug) {
    // Use async version if KV is available and we can handle promises
    // For backward compatibility with existing sync code, we'll use file system
    // in sync contexts, but note this means KV won't be used in current implementation
    // A proper fix would be to convert the API routes to async

    if (isVercel && kvClient) {
        // Since we're in a sync context but want to use KV,
        // we'll fall back to file system for now but log that KV is available
        // In a production fix, you'd convert the route handlers to async
        console.info('Vercel KV is available but using file system for sync compatibility. Consider upgrading to async API routes.');
    }

    return loadViewCounts()[slug] || 0;
}

function incrementViewCount(slug) {
    // For the same reason as above, we'll use file system in sync context
    // but note that for true Vercel persistence, KV should be used with async routes

    if (isVercel && kvClient) {
        console.info('Vercel KV is available but using file system for sync compatibility. Consider upgrading to async API routes.');
    }

    const viewCounts = loadViewCounts();
    const currentCount = Number(viewCounts[slug] || 0);
    const nextCount = (Number.isFinite(currentCount) && currentCount >= 0 ? currentCount : 0) + 1;
    viewCounts[slug] = nextCount;
    saveViewCounts(viewCounts);
    return nextCount;
}

// Async versions for future use when converting routes to async
async function getViewCountAsync(slug) {
    if (isVercel && kvClient) {
        return await getViewCountFromKV(slug);
    }
    return getViewCount(slug); // fallback to sync version
}

async function incrementViewCountAsync(slug) {
    if (isVercel && kvClient) {
        return await incrementViewCountFromKV(slug);
    }
    return incrementViewCount(slug); // fallback to sync version
}

module.exports = {
    loadOptOutList,
    saveOptOutList,
    ensureOptOutFile,
    ensureViewCountsFile,
    loadViewCounts,
    saveViewCounts,
    getViewCount,
    incrementViewCount,
    // Async versions for future route updates
    getViewCountAsync,
    incrementViewCountAsync
};
