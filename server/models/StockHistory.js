const mongoose = require("mongoose");

const stockHistorySchema = new mongoose.Schema(
  {
    
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    
    previousStock: {
      type: Number,
      required: true,
      min: 0,
    },
    
    newStock: {
      type: Number,
      required: true,
      min: 0,
    },
    
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    
    reason: {
      type: String,
      default: "Manual update",
      trim: true,
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

module.exports = mongoose.model("StockHistory", stockHistorySchema);
