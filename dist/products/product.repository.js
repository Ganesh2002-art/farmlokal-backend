"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProductsFromDB = getProductsFromDB;
const db_1 = require("../config/db");
async function getProductsFromDB(query) {
    const { cursor = 0, limit = 20, sort = "id", category, search } = query;
    let sql = "SELECT * FROM products WHERE id > ?";
    const params = [cursor];
    if (category) {
        sql += " AND category = ?";
        params.push(category);
    }
    if (search) {
        sql += " AND name LIKE ?";
        params.push(`%${search}%`);
    }
    sql += ` ORDER BY ${sort} LIMIT ?`;
    params.push(Number(limit));
    const [rows] = await db_1.db.query(sql, params);
    return rows;
}
