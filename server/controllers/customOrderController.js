const CustomOrder = require('../models/CustomOrder');

// @desc    Submit a custom crochet order
// @route   POST /api/custom
// @access  Private
const submitCustomOrder = async (req, res) => {
  try {
    const { description, budget } = req.body;

    if (!description || !budget) {
      return res.status(400).json({ message: 'Description and budget are required' });
    }

    const referenceImage = req.file ? `/uploads/${req.file.filename}` : null;

    const customOrder = await CustomOrder.create({
      user: req.user._id,
      description,
      budget: Number(budget),
      referenceImage,
    });

    res.status(201).json(customOrder);
  } catch (error) {
    res.status(500).json({ message: 'Failed to submit custom order', error: error.message });
  }
};

// @desc    Get all custom orders (admin)
// @route   GET /api/custom
// @access  Admin
const getAllCustomOrders = async (req, res) => {
  try {
    const orders = await CustomOrder.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch custom orders', error: error.message });
  }
};

// @desc    Get custom orders for logged-in user
// @route   GET /api/custom/my
// @access  Private
const getMyCustomOrders = async (req, res) => {
  try {
    const orders = await CustomOrder.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch your custom orders', error: error.message });
  }
};

// @desc    Update custom order status and admin note
// @route   PUT /api/custom/:id/status
// @access  Admin
const updateCustomOrderStatus = async (req, res) => {
  try {
    const order = await CustomOrder.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Custom order not found' });
    }
    order.status = req.body.status || order.status;
    order.adminNote = req.body.adminNote !== undefined ? req.body.adminNote : order.adminNote;
    const updated = await order.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update custom order', error: error.message });
  }
};

module.exports = {
  submitCustomOrder,
  getAllCustomOrders,
  getMyCustomOrders,
  updateCustomOrderStatus,
};
