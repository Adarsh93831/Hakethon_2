const mongoose = require("mongoose");

const addOnSchema = new mongoose.Schema(
  {
    
    name: {
      type: String,
      required: true,
      trim: true,
    },
    
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const comboSchema = new mongoose.Schema(
  {
    
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    
    discountPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    
    title: {
      type: String,
      required: true,
      trim: true,
    },
    
    description: {
      type: String,
      required: true,
      trim: true,
    },
    
    image: {
      type: String,
      default: "",
    },
    
    cost: {
      type: Number,
      required: true,
      min: 0,
    },
    
    taxPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
    
    isAvailable: {
      type: Boolean,
      default: true,
    },
    
    addOns: {
      type: [addOnSchema],
      default: [],
    },
    
    combos: {
      type: [comboSchema],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
