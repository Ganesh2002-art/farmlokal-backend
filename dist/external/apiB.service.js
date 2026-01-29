"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerWebhook = registerWebhook;
const axios_1 = __importDefault(require("axios"));
async function registerWebhook() {
    return axios_1.default.post("https://webhook.site/your-id", {
        callbackUrl: "https://yourdomain.com/webhook"
    });
}
