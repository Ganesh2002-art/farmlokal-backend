"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rateLimiter = rateLimiter;
const redis_1 = require("../config/redis");
async function rateLimiter(req, res, next) {
    const key = `rate:${req.ip}`;
    const count = await redis_1.redis.incr(key);
    if (count === 1)
        await redis_1.redis.expire(key, 60);
    if (count > 100)
        return res.status(429).json({ message: "Too many requests" });
    next();
}
