import axios from "axios";
import { env } from "../config/env";

export async function fetchOAuthToken() {
  const res = await axios.post(env.OAUTH_URL, {
    username: "emilys",
    password: "emilyspass"
  });

  return {
    accessToken: res.data.token,
    expiresIn: 3600
  };
}
