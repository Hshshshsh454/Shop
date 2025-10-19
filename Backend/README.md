# ShopSphere Backend

Minimal Node.js + Express + MongoDB backend for the ShopSphere demo app.

## Features
- User signup & login (bcrypt + JWT)
- Products API (list, filter, create)
- MongoDB via Mongoose

## Quick start

1. Install deps:
   ```bash
   npm install
   ```
2. Create a `.env` file (use `.env.example`).
3. Run dev server:
   ```bash
   npm run dev
   ```
4. Default server: http://localhost:5000

## API
- `POST /api/auth/signup` { name, email, password }
- `POST /api/auth/login` { email, password }
- `GET /api/products` ?category=&subcategory=
- `POST /api/products` (create product)

## Notes
This is a starter project. For production:
- Validate inputs more strictly
- Add rate-limiting, helmet, logging
- Use HTTPS, secure JWT secret, and environment management
