import axios from "axios";

export async function registerWebhook() {
  return axios.post("https://webhook.site/your-id", {
    callbackUrl: "https://yourdomain.com/webhook"
  });
}
