"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.webhookHandler = webhookHandler;
const redis_1 = require("../config/redis");
async function webhookHandler(req, res) {
    const eventId = req.body.id;
    const exists = await redis_1.redis.get(`event:${eventId}`);
    if (exists)
        return res.sendStatus(200);
    await redis_1.redis.set(`event:${eventId}`, "processed", "EX", 86400);
    console.log("Processed webhook:", req.body);
    res.sendStatus(200);
}
