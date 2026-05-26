const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Custom middleware for Validation (Stretch Goal)
const validateProduct = (req, res, next) => {
  const { name, price } = req.body;
  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'Valid product name is required.' });
  }
  if (price === undefined || typeof price !== 'number' || price < 0) {
    return res.status(400).json({ error: 'Valid positive price is required.' });
  }
  next();
};

// 1. GET /products (Get all products + Query String support)
router.get('/', (req, res, next) => {
  try {
    let allProducts = Product.findAll();

    // Core Requirement: Query string support (Filter by name)
    if (req.query.name) {
      const searchTerm = req.query.name.toLowerCase();
      allProducts = allProducts.filter(p => p.name.toLowerCase().includes(searchTerm));
    }

    // Core Requirement: Query string support (Sort by price)
    if (req.query.sort === 'price') {
      allProducts.sort((a, b) => a.price - b.price);
    }

    res.status(200).json(allProducts);
  } catch (error) {
    next(error);
  }
});

// 2. GET /products/:id (Get a single product)
router.get('/:id', (req, res, next) => {
  try {
    const product = Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: `Product with ID ${req.params.id} not found.` });
    }
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
});

// 3. POST /products (Add a new product)
router.post('/', validateProduct, (req, res, next) => {
  try {
    const newProduct = Product.create(req.body);
    // 201 Created status code
    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
});

// 4. PUT /products/:id (Update a product)
router.patch('/:id', (req, res, next) => {
  try {
    const updatedProduct = Product.updateById(req.params.id, req.body);
    
    if (!updatedProduct) {
      return res.status(404).json({ error: `Product with ID ${req.params.id} not found.` });
    }
    
    res.status(200).json(updatedProduct);
  } catch (error) {
    next(error);
  }
});

// 5. DELETE /products/:id (Remove a product)
router.delete('/:id', (req, res, next) => {
  try {
    const isDeleted = Product.deleteById(req.params.id);
    
    if (!isDeleted) {
      return res.status(404).json({ error: `Product with ID ${req.params.id} not found.` });
    }
    
    res.status(200).json({ message: 'Product deleted successfully.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;