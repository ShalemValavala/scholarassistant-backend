const Order = require("../models/Order");

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const newOrder = new Order({
      name: req.body.name,
      email: req.body.email,
      service: req.body.service,
      file: req.file ? req.file.filename : null,
      paymentId: req.body.paymentId
    });

    await newOrder.save();
    res.json({ message: "Order saved successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
};

// Get Orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json(err);
  }
};