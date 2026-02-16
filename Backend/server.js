const express = require("express");
const cors = require("cors");
const cron = require("node-cron");
const { connectDB, Product, Price } = require("./db");
const fetchPrice = require("./scraper");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 8000;

// Connect to MongoDB
connectDB();

// Add product
app.post("/track", async (req, res) => {
  const { url, name } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL required" });
  }

  try {
    // Check if product exists already
    let product = await Product.findOne({ url });
    if (!product) {
      product = new Product({ url, name });
      await product.save();
    }

    // Fetch initial price
    const priceValue = await fetchPrice(url);
    if (priceValue !== null) {
      const price = new Price({
        product_id: product._id,
        price: priceValue,
        timestamp: new Date()
      });
      await price.save();
    }

    res.json({ id: product._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


// Get all products with prices
app.get("/prices", async (req, res) => {
  try {
    const products = await Product.find();
    if (products.length === 0) return res.json([]);

    const result = [];

    for (const p of products) {
      const prices = await Price.find({ product_id: p._id }).sort({ timestamp: -1 });
      result.push({
        id: p._id,
        url: p.url,
        name: p.name,
        prices
      });
    }

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


// Delete product
app.delete("/product/:id", async (req, res) => {
  const id = req.params.id;

  try {
    await Product.findByIdAndDelete(id);
    await Price.deleteMany({ product_id: id });

    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


// Scheduler (every 30 min)
cron.schedule("*/30 * * * *", async () => {
  console.log("Running scheduled update...");

  try {
    const products = await Product.find();
    for (let p of products) {
      const priceValue = await fetchPrice(p.url);

      if (priceValue !== null) {
        const price = new Price({
          product_id: p._id,
          price: priceValue,
          timestamp: new Date()
        });
        await price.save();
      }
    }
  } catch (err) {
    console.error("Error in cron job:", err);
  }
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
