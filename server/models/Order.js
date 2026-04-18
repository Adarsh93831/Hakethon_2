const mongoose = require("mongoose");

const selectedAddOnSchema = new mongoose.Schema(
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

const orderItemSchema = new mongoose.Schema(
  {
    
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    
    title: {
      type: String,
      required: true,
    },
    
    image: {
      type: String,
      default: "",
    },
    
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    
    priceAtOrder: {
      type: Number,
      required: true,
      min: 0,
    },
    
    selectedAddOns: {
      type: [selectedAddOnSchema],
      default: [],
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    
    items: {
      type: [orderItemSchema],
      required: true,
      default: [],
    },
    
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    
    status: {
      type: String,
      enum: ["pending", "confirmed", "delivered", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
