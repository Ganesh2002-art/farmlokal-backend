"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.retryRequest = retryRequest;
async function retryRequest(fn, retries = 3) {
    try {
        return await fn();
    }
    catch (err) {
        if (retries === 0)
            throw err;
        await new Promise(res => setTimeout(res, 1000));
        return retryRequest(fn, retries - 1);
    }
}
