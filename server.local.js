// Local dev entry point — not used by Vercel
// Run: npm run dev   (or node server.local.js)
const app = require("./api/index");

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`VegeeShop API running locally at http://localhost:${PORT}`);
  console.log("Available routes:");
  console.log("  GET  /products");
  console.log("  GET  /products/:id");
  console.log("  GET  /categories");
  console.log("  GET  /heroImages");
  console.log("  GET  /best-price");
  console.log("  GET  /usersInfo");
  console.log("  GET  /services");
  console.log("  GET  /countup");
  console.log("  GET  /about");
  console.log("  GET  /contact-info");
  console.log("  GET/POST/PUT/PATCH/DELETE  /cartItems");
});
