const fs = require('fs');
const path = require('path');

const OPTOUT_PATH = path.join(__dirname, '..', 'optout.json');
const VIEW_COUNTS_PATH = path.join(__dirname, '..', 'view-counts.json');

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

function loadViewCounts() {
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
    ensureViewCountsFile();
    fs.writeFileSync(VIEW_COUNTS_PATH, JSON.stringify(viewCounts, null, 2));
}

function getViewCount(slug) {
    const viewCounts = loadViewCounts();
    const count = Number(viewCounts[slug] || 0);
    return Number.isFinite(count) && count >= 0 ? count : 0;
}

function incrementViewCount(slug) {
    const viewCounts = loadViewCounts();
    const currentCount = Number(viewCounts[slug] || 0);
    const nextCount = (Number.isFinite(currentCount) && currentCount >= 0 ? currentCount : 0) + 1;
    viewCounts[slug] = nextCount;
    saveViewCounts(viewCounts);
    return nextCount;
}

module.exports = {
    loadOptOutList,
    saveOptOutList,
    ensureOptOutFile,
    ensureViewCountsFile,
    loadViewCounts,
    saveViewCounts,
    getViewCount,
    incrementViewCount
};
