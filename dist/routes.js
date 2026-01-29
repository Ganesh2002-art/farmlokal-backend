"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_controller_1 = require("./products/product.controller");
const webhook_controller_1 = require("./external/webhook.controller");
const rateLimiter_middleware_1 = require("./middlewares/rateLimiter.middleware");
const apiA_service_1 = require("./external/apiA.service");
const router = (0, express_1.Router)();
router.get("/products", rateLimiter_middleware_1.rateLimiter, product_controller_1.listProducts);
router.get("/external/api-a", async (req, res) => {
    const data = await (0, apiA_service_1.fetchApiAData)();
    res.json(data.data);
});
router.post("/webhook", webhook_controller_1.webhookHandler);
exports.default = router;
