"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listProducts = listProducts;
const product_service_1 = require("./product.service");
async function listProducts(req, res) {
    const data = await (0, product_service_1.getProducts)(req.query);
    res.json(data);
}
