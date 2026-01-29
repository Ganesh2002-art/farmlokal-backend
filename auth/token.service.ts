import { redis } from "../config/redis";
import { fetchOAuthToken } from "./oauth.client";

const TOKEN_KEY = "oauth_token";

export async function getAccessToken() {
  const cached = await redis.get(TOKEN_KEY);
  if (cached) return cached;

  const token = await fetchOAuthToken();
  await redis.set(TOKEN_KEY, token.accessToken, "EX", token.expiresIn - 60);

  return token.accessToken;
}
