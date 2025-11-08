const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: String,
  stock: { type: Number, default: 0 }, 
  expiryDate: Date 
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
