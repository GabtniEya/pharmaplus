const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  date: { type: Date, default: Date.now },
  customer: {
    email: String,
    phone: String,
    address: String,
    payment: String,
  },
  items: Array,
  total: Number,
  status: { type: String, default: "Confirmée" },
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
