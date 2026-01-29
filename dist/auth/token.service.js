"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAccessToken = getAccessToken;
const redis_1 = require("../config/redis");
const oauth_client_1 = require("./oauth.client");
const TOKEN_KEY = "oauth_token";
async function getAccessToken() {
    const cached = await redis_1.redis.get(TOKEN_KEY);
    if (cached)
        return cached;
    const token = await (0, oauth_client_1.fetchOAuthToken)();
    await redis_1.redis.set(TOKEN_KEY, token.accessToken, "EX", token.expiresIn - 60);
    return token.accessToken;
}
