# FarmLokal Backend Assignment

Backend service for Product Listing API built with **Node.js, TypeScript, MySQL, and Redis**.

---

## 🚀 Tech Stack
- Node.js
- TypeScript
- Express.js
- MySQL
- Redis (for caching)
- Axios

---

## 📂 Project Structure
Product/
│── app.ts
│── server.ts
│── routes.ts
│── products/
│ ├── product.controller.ts
│ ├── product.service.ts
│ ├── product.repository.ts
│── config/
│ ├── db.ts
│ ├── redis.ts
│ ├── env.ts
│── middlewares/
│ ├── rateLimiter.middleware.ts
│── external/
│ ├── apiA.service.ts
│ ├── webhook.controller.ts
│── database.sql
│── package.json
│── tsconfig.json


---

## ⚙️ Setup Instructions

### 1️⃣ Install dependencies
```bash
npm install
CREATE DATABASE farmlokal;

"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p farmlokal < database.sql\


Start Redis server:
redis-server

4️⃣ Run project

Development:

npm run dev


Build:

npm run build


Start:

npm start

✅ Get Products
GET /products

Filters
/products?category=beauty
/products?search=Red
/products?cursor=5&limit=5

External API
GET /external/api-a

Webhook
POST /webhook

⚡ Features

Cursor-based pagination

Search and category filter

Redis caching (60s TTL)

Rate limiting

External API integration

Webhook handler

Clean layered architecture (Controller → Service → Repository)

👨‍💻 Author

Devana Siva Naga Ganesh Babi


---

## ✅ 2. Push to GitHub

From your project folder:

```bash
git init
git add .
git commit -m "Initial commit - FarmLokal backend assignment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main

(Replace URL with your repo link)