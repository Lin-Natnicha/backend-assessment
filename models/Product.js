// Core Requirement: Products stored in an in-memory array
let products = [];

// A mock model to handle data operations
const ProductModel = {
  findAll: () => {
    return products;
  },
  
  findById: (id) => {
    return products.find(p => p.id === id);
  },
  
  create: (productData) => {
    const newProduct = {
      id: String(Date.now()), // Generate unique ID
      name: productData.name,
      price: Number(productData.price),
      quantity: productData.quantity !== undefined ? Number(productData.quantity) : 1
    };
    products.push(newProduct);
    return newProduct;
  },
  
  updateById: (id, updateData) => {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;

    // Merge existing product with updated fields
    products[index] = { ...products[index], ...updateData };
    return products[index];
  },
  
  deleteById: (id) => {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return false;
    
    products.splice(index, 1);
    return true;
  }
};

module.exports = ProductModel;