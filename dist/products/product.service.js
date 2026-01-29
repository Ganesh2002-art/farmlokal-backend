"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProducts = getProducts;
const redis_1 = require("../config/redis");
const product_repository_1 = require("./product.repository");
async function getProducts(query) {
    const cacheKey = `products:${JSON.stringify(query)}`;
    const cached = await redis_1.redis.get(cacheKey);
    if (cached)
        return JSON.parse(cached);
    const data = await (0, product_repository_1.getProductsFromDB)(query);
    await redis_1.redis.set(cacheKey, JSON.stringify(data), "EX", 60);
    return data;
}
