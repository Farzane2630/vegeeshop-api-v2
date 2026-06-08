const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

// ─── SEED DATA ────────────────────────────────────────────────────────────────
// Mirrors your original db.json exactly. This is intentional: for a portfolio
// showcase the data is read-only except for cartItems, which are kept in
// memory per-server-instance (good enough for demos; resets on cold start).

const products = [
  { id: "58",  title: "BROCOLLI",        price: 7,  rate: 3,   sold: 900,  cover: "/images/brocollie.jpg",       inStock: 1, category: "Vegetables", discount: 5  },
  { id: "39",  title: "Fruits JUICE",    price: 15, rate: 4,   sold: 1600, cover: "/images/fruit-juice.jpg",     inStock: 1, category: "Juice",       discount: 3  },
  { id: "123", title: "ALMOND",          price: 19, rate: 4.4, sold: 900,  cover: "/images/almond.jpg",          inStock: 1, category: "Dried",       discount: 5  },
  { id: "34",  title: "SUNFLOWER SEEDS", price: 14, rate: 4.4, sold: 800,  cover: "/images/sunflower-seeds.jpg", inStock: 1, category: "Dried",       discount: 3  },
  { id: "35",  title: "ORANGE JUICE",    price: 9,  rate: 4.4, sold: 900,  cover: "/images/orange-juice.jpg",    inStock: 1, category: "Juice",       discount: 3  },
  { id: "8",   title: "BROCOLLI",        price: 7,  rate: 3,   sold: 900,  cover: "/images/brocollie.jpg",       inStock: 1, category: "Vegetables", discount: 5  },
  { id: "9",   title: "Fruits JUICE",    price: 15, rate: 4,   sold: 1600, cover: "/images/fruit-juice.jpg",     inStock: 1, category: "Juice",       discount: 3  },
  { id: "13",  title: "ALMOND",          price: 19, rate: 4.4, sold: 900,  cover: "/images/almond.jpg",          inStock: 1, category: "Dried",       discount: 5  },
  { id: "14",  title: "SUNFLOWER SEEDS", price: 14, rate: 4.4, sold: 800,  cover: "/images/sunflower-seeds.jpg", inStock: 1, category: "Dried",       discount: 3  },
  { id: "15",  title: "ORANGE JUICE",    price: 9,  rate: 4.4, sold: 900,  cover: "/images/orange-juice.jpg",    inStock: 1, category: "Juice",       discount: 10 },
];

const categories = [
  { id: "5", title: "All",        cover: "/images/category-4.jpg" },
  { id: "1", title: "Vegetables", cover: "/images/category-1.jpg" },
  { id: "2", title: "Fruits",     cover: "/images/category-2.jpg" },
  { id: "3", title: "Juice",      cover: "/images/category-3.jpg" },
  { id: "4", title: "Dried",      cover: "/images/category-4.jpg" },
];

const heroImages = [
  { id: "1", url: "/images/bg_1.jpg"   },
  { id: "2", url: "/images/p_bg_1.jpg" },
  { id: "3", url: "/images/bg_2.jpg"   },
];

const bestPrice = {
  id: 1,
  productTitle: "Spinach",
  price: "10",
  totalPrice: 0,
  discount: "5",
  bgUrl: "/images/bg_3.jpg",
};

const usersInfo = [
  { userID: 1, userName: "Farzane",  userImgUrl: "/images/person.jpg", userCommentText: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.", id: "6a29" },
  { userID: 2, userName: "Hossein",  userImgUrl: "/images/person.jpg", userCommentText: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.", id: "2320" },
  { userID: 3, userName: "Sahel",    userImgUrl: "/images/person.jpg", userCommentText: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.", id: "8ef2" },
  { userID: 4, userName: "Stephie",  userImgUrl: "/images/person.jpg", userCommentText: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.", id: "a50e" },
];

const services = [
  { url: "/images/free-delivery.png",    title: "Free Shipping",    detail: "on order over $100",    bg: "#e4b2d6", id: "ebfe" },
  { url: "/images/grocery-cart.png",     title: "Always Fresh",     detail: "products well packaged", bg: "#dcc698", id: "8968" },
  { url: "/images/premium-quality.png",  title: "Superior Quality", detail: "quality products",       bg: "#a2d1e1", id: "ae0e" },
  { url: "/images/customer-service.png", title: "Support",          detail: "24/7 support",           bg: "#dcd691", id: "c4e0" },
];

const countup = [
  { end: 1056, desc: "HAPPY CUSTOMERS", id: "dfaf" },
  { end: 93,   desc: "BRANCHES",        id: "5597" },
  { end: 60,   desc: "PARTNER",         id: "a5f6" },
  { end: 20,   desc: "AWARDS",          id: "0557" },
];

const about = { url: "/images/about.jpg" };

const contactInfo = {
  address: "Suite 721, New York, USA",
  email: "farzanekazemi8517@gmail.com",
  phone: "+989120738517",
  website: "www.vegeeshop.com",
};

// In-memory cart — resets on cold start, which is fine for a demo/portfolio app
let cartItems = [
  {
    id: "c7dd8c53-c142-426c-9e35-ea73f2c5e79e",
    title: "BROCOLLI",
    price: 7,
    quantity: 1,
    rate: 3,
    sold: 900,
    cover: "/images/brocollie.jpg",
    inStock: 1,
    category: "Vegetables",
    discount: 5,
  },
];

// ─── ROUTES ───────────────────────────────────────────────────────────────────

// Health check
app.get("/", (req, res) => res.json({ status: "ok", message: "VegeeShop API is running 🥦" }));

// Products
app.get("/products", (req, res) => {
  const { category } = req.query;
  if (category && category !== "All") {
    return res.json(products.filter((p) => p.category === category));
  }
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

// Categories
app.get("/categories", (req, res) => res.json(categories));
app.get("/categories/:id", (req, res) => {
  const cat = categories.find((c) => c.id === req.params.id);
  if (!cat) return res.status(404).json({ error: "Category not found" });
  res.json(cat);
});

// Hero images
app.get("/heroImages", (req, res) => res.json(heroImages));

// Best price (json-server exposes single objects as a resource too)
app.get("/best-price", (req, res) => res.json(bestPrice));

// User testimonials
app.get("/usersInfo", (req, res) => res.json(usersInfo));

// Services section
app.get("/services", (req, res) => res.json(services));

// Stats / countup numbers
app.get("/countup", (req, res) => res.json(countup));

// About image
app.get("/about", (req, res) => res.json(about));

// Contact info
app.get("/contact-info", (req, res) => res.json(contactInfo));

// ─── CART (full CRUD — mirrors json-server behaviour) ─────────────────────────

// GET all cart items
app.get("/cartItems", (req, res) => res.json(cartItems));

// GET single cart item
app.get("/cartItems/:id", (req, res) => {
  const item = cartItems.find((c) => c.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Cart item not found" });
  res.json(item);
});

// POST — add item to cart
app.post("/cartItems", (req, res) => {
  const newItem = { id: uuidv4(), ...req.body };
  cartItems.push(newItem);
  res.status(201).json(newItem);
});

// PUT — replace a cart item (json-server full update)
app.put("/cartItems/:id", (req, res) => {
  const index = cartItems.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Cart item not found" });
  cartItems[index] = { id: req.params.id, ...req.body };
  res.json(cartItems[index]);
});

// PATCH — partial update (quantity changes, etc.)
app.patch("/cartItems/:id", (req, res) => {
  const index = cartItems.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Cart item not found" });
  cartItems[index] = { ...cartItems[index], ...req.body };
  res.json(cartItems[index]);
});

// DELETE — remove from cart
app.delete("/cartItems/:id", (req, res) => {
  const index = cartItems.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Cart item not found" });
  const [deleted] = cartItems.splice(index, 1);
  res.json(deleted);
});

// ─── EXPORT for Vercel ────────────────────────────────────────────────────────
module.exports = app;
