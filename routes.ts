import { Router } from "express";
import { listProducts } from "./products/product.controller";
import { webhookHandler } from "./external/webhook.controller";
import { rateLimiter } from "./middlewares/rateLimiter.middleware";
import { fetchApiAData } from "./external/apiA.service";

const router = Router();

router.get("/products", rateLimiter, listProducts);
router.get("/external/api-a", async (req, res) => {
  const data = await fetchApiAData();
  res.json(data.data);
});
router.post("/webhook", webhookHandler);

export default router;
