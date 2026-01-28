const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.post("/bulk", async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body);

    const products = await Product.insertMany(req.body);

    res.status(201).json(products);
  } catch (error) {
    console.error("❌ Bulk insert error:", error);
    res.status(500).json({ message: error.message });
  }
});

// GET all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new product
router.post('/', async (req, res) => {
  const product = new Product({
    name: req.body.name,
    price: req.body.price,
    image: req.body.image,
    description: req.body.description
  });

  try {
    const newProduct = await product.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});



module.exports = router;
