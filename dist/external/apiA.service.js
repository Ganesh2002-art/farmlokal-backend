"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchApiAData = fetchApiAData;
const axios_1 = __importDefault(require("axios"));
const retry_1 = require("../utils/retry");
async function fetchApiAData() {
    return (0, retry_1.retryRequest)(() => axios_1.default.get("https://dummyjson.com/products", { timeout: 3000 }));
}
