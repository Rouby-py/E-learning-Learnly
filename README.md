# Learnly

A course marketplace built with React, Node.js, and MySQL. Lets users browse and purchase courses, handles a cart and checkout flow, and keeps track of enrollments — basically a stripped-down Udemy clone for learning purposes.

## What's inside

```text
.
├── frontend/        # React + Vite SPA
├── backend/         # Express API + SQL schema
│   ├── src/
│   └── sql/
├── index.html       # Static files kept from the original version
├── course.html
├── css/
└── js/
```

## Before you start

You'll need Node.js 18+ and XAMPP running with MySQL on `localhost:3306`. phpMyAdmin comes with XAMPP so that part's covered.

## Setup

**Database** — open phpMyAdmin and import `backend/sql/learnly_full.sql`. This creates the `learnly` database with all tables and some seed courses already in there.

**Backend:**
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Runs on `http://localhost:5050`. If your XAMPP MySQL credentials aren't the defaults, update `.env` accordingly.

**Frontend:**
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Runs on `http://localhost:5173`.

## What works

- Course browsing with search, filters, and sorting
- Individual course detail pages
- Register / login / logout with session-based auth
- Cart (add, update quantity, remove) — requires being logged in
- Two checkout paths: Buy Now and full cart checkout
- Demo payment gateway with three outcomes: success, declined, or invalid card
- Payments logged to the DB regardless of outcome
- Successful purchases create order and enrollment records
- My Learning page showing courses you've bought

## Testing payments

Use any Luhn-valid card like `4242 4242 4242 4242` with any expiry and a 3–4 digit CVV. To force a decline, use a valid card number ending in `0000`.

## API at a glance

| Method | Route |
|---|---|
| POST | `/api/auth/register` |
| POST | `/api/auth/login` |
| POST | `/api/auth/logout` |
| GET | `/api/auth/me` |
| GET | `/api/courses` |
| GET | `/api/courses/:id` |
| GET | `/api/cart` |
| POST | `/api/cart/items` |
| PATCH | `/api/cart/items/:courseId` |
| DELETE | `/api/cart/items/:courseId` |
| POST | `/api/checkout/buy-now` |
| POST | `/api/checkout/cart` |
| GET | `/api/orders` |
| GET | `/api/orders/:id` |
| GET | `/api/enrollments` |