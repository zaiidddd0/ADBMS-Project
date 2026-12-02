# ShopDB — ADBMS Online Shopping Management System

Complete full-stack Online Shopping Management System powered by **Node.js, Express.js, Mongoose, Bootstrap 5**, and **Local MongoDB Community Server** (`mongodb://127.0.0.1:27017/online_shopping`) with **MongoDB Compass**.

## Collections Created Automatically (`online_shopping`)
1. `users`
2. `products`
3. `categories`
4. `carts`
5. `orders`
6. `payments`
7. `browsing_history`
8. `activity_logs`

## Quick Start (After Installing Local MongoDB Community Server)
1. Ensure MongoDB Community Server is running on `127.0.0.1:27017` (and Replica Set `rs0` is enabled for multi-document ACID transactions — run `scripts/setup-replica-set.ps1` as Administrator).
2. Install dependencies (already installed if `node_modules/` exists):
   ```bash
   npm install
   ```
3. Start the server (automatically creates all 8 collections, indexes, and seeds sample data if empty):
   ```bash
   npm start
   ```
4. Verify collections & document counts in local MongoDB:
   ```bash
   npm run verify
   ```
5. Open `http://localhost:5000` in your browser and connect MongoDB Compass to `mongodb://127.0.0.1:27017/online_shopping`.

## Demo Accounts
- **Admin**: `admin@shopdb.local` / `Admin@123`
- **Customer**: `alice@example.com` / `Customer@123`
