import { redis } from "../config/redis";
import { getProductsFromDB } from "./product.repository";

export async function getProducts(query: any) {
  const cacheKey = `products:${JSON.stringify(query)}`;

  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  const data = await getProductsFromDB(query);

  await redis.set(cacheKey, JSON.stringify(data), "EX", 60);
  return data;
}
