"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchOAuthToken = fetchOAuthToken;
const axios_1 = __importDefault(require("axios"));
const env_1 = require("../config/env");
async function fetchOAuthToken() {
    const res = await axios_1.default.post(env_1.env.OAUTH_URL, {
        username: "emilys",
        password: "emilyspass"
    });
    return {
        accessToken: res.data.token,
        expiresIn: 3600
    };
}
