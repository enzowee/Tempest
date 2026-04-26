const { isOptedOut, optOutUser, optInUser } = require('./optOut');
const { deepEqual, corsOriginCheck, getMember, formatUserData } = require('./helpers');
const { getViewCount, incrementViewCount } = require('./fileSystem');

module.exports = {
    isOptedOut,
    optOutUser,
    optInUser,
    deepEqual,
    corsOriginCheck,
    getMember,
    formatUserData,
    getViewCount,
    incrementViewCount
};
