import dotenv from "dotenv";
dotenv.config();

export const env = {
  PORT: process.env.PORT || 3000,
  DB_HOST: process.env.DB_HOST || "localhost",
  DB_USER: process.env.DB_USER || "root",
  DB_PASSWORD: process.env.DB_PASSWORD || "root",
  DB_NAME: process.env.DB_NAME || "farmlokal",
  REDIS_URL: process.env.REDIS_URL || "redis://localhost:6379",
  OAUTH_URL: "https://dummyjson.com/auth/login"
};
