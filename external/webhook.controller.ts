import { Request, Response } from "express";
import { redis } from "../config/redis";

export async function webhookHandler(req: Request, res: Response) {
  const eventId = req.body.id;
  const exists = await redis.get(`event:${eventId}`);

  if (exists) return res.sendStatus(200);

  await redis.set(`event:${eventId}`, "processed", "EX", 86400);

  console.log("Processed webhook:", req.body);
  res.sendStatus(200);
}
