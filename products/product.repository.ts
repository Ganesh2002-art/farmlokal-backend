import { db } from "../config/db";

export async function getProductsFromDB(query: any) {
  const { cursor = 0, limit = 20, sort = "id", category, search } = query;

  let sql = "SELECT * FROM products WHERE id > ?";
  const params: any[] = [cursor];

  if (category) {
    sql += " AND category = ?";
    params.push(category);
  }

 if (search) {
  sql += " AND title LIKE ?";
  params.push(`%${search}%`);
}


  sql += ` ORDER BY ${sort} LIMIT ?`;
  params.push(Number(limit));

  const [rows] = await db.query(sql, params);
  return rows;
}
