const mongoose = require('mongoose');

const customOrderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    description: {
      type: String,
      required: [true, 'Description of your custom order is required'],
    },
    referenceImage: {
      type: String, // optional file path
    },
    budget: {
      type: Number,
      required: [true, 'Budget is required'],
      min: 0,
    },
    status: {
      type: String,
      enum: ['submitted', 'reviewed', 'accepted', 'rejected', 'completed'],
      default: 'submitted',
    },
    adminNote: {
      type: String, // optional note from admin
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CustomOrder', customOrderSchema);
