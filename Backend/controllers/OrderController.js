const Order = require("../models/order");

exports.createOrder = async (req, res) => {
  try {
    const { products, totalAmount } = req.body;
    
    if (!products || products.length === 0) {
      return res.status(400).json({ message: "No products in order" });
    }
    
    const order = new Order({
      user: req.user._id,
      products,
      totalAmount
    });
    
    await order.save();
    await order.populate("user", "username email");
    
    res.status(201).json({
      message: "Order created successfully",
      order
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("user", "username email")
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
