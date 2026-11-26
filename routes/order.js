const express = require("express");
const Order = require("../models/order");
const orderRouter = express.Router();

orderRouter.post("/", async (req, res) => {
  try {
    const order = await new Order(req.body).save();
    res.status(201).send({ order, msg: "order is added" });
  } catch (error) {
    res.status(400).send({ msg: "order could not be added", error: error.message });
  }
});

orderRouter.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.send({ orders, msg: "all orders" });
  } catch (error) {
    res.status(500).send({ msg: "orders could not be loaded" });
  }
});

module.exports = orderRouter;
