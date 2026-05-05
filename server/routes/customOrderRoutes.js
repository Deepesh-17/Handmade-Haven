const express = require('express');
const router = express.Router();
const {
  submitCustomOrder,
  getAllCustomOrders,
  getMyCustomOrders,
  updateCustomOrderStatus,
} = require('../controllers/customOrderController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/', protect, upload.single('referenceImage'), submitCustomOrder);
router.get('/my', protect, getMyCustomOrders);
router.get('/', protect, admin, getAllCustomOrders);
router.put('/:id/status', protect, admin, updateCustomOrderStatus);

module.exports = router;
