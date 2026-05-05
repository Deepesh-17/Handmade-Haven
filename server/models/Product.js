const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    image: {
      type: String, // relative path like /uploads/filename.jpg
      required: [true, 'Product image is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    madeToOrderDays: {
      type: Number,
      default: 3,
      min: 1,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
