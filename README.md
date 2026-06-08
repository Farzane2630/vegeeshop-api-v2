# VegeeShop API 🥦

A production-ready REST API for the [VegeeShop](https://github.com/Farzane2630/vegeeshop-app) e-commerce frontend, built with **Node.js + Express** and deployed as a **Vercel Serverless Function**.

Replaces the `json-server` prototype with a real, deployable backend.

## Live API

```
https://vegeeshop-api.vercel.app
```

## Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/products` | All products (supports `?category=Juice`) |
| GET | `/products/:id` | Single product |
| GET | `/categories` | All categories |
| GET | `/heroImages` | Hero slider images |
| GET | `/best-price` | Best price deal section |
| GET | `/usersInfo` | Testimonials |
| GET | `/services` | Service cards |
| GET | `/countup` | Stats numbers |
| GET | `/about` | About section |
| GET | `/contact-info` | Contact details |
| GET | `/cartItems` | All cart items |
| POST | `/cartItems` | Add item to cart |
| PUT | `/cartItems/:id` | Replace cart item |
| PATCH | `/cartItems/:id` | Update cart item (e.g. quantity) |
| DELETE | `/cartItems/:id` | Remove from cart |

## Tech Stack

- **Node.js 18** + **Express 4**
- **Vercel Serverless** (zero-config deployment)
- **uuid** for cart item IDs
- **cors** enabled for cross-origin frontend requests

## Run Locally

```bash
git clone https://github.com/Farzane2630/vegeeshop-api
cd vegeeshop-api
npm install
npm run dev        # runs on http://localhost:3001
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel            # follow the prompts — done in ~30 seconds
```

## Connect Your Frontend

In your React app, change the base URL:

```js
// Before (json-server)
const BASE_URL = "http://localhost:3000";

// After
const BASE_URL = "https://your-api-name.vercel.app";
```

## Author

**Farzane Kazemi** — [GitHub](https://github.com/Farzane2630) · [LinkedIn](https://www.linkedin.com/in/farzane-kazemi/)
