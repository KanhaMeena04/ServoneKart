const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const {
  getVendors,
  getVendorCredentials,
  updateVendorCredentials,
  getVendorById,
  updateVendorStatus,
  updateVendorCommission,
  updateVendorProfile
} = require('../controllers/vendorController');

// All vendor management routes are protected for admin
router.get('/credentials/all', protect, admin, getVendorCredentials);
router.put('/:id/credentials', protect, admin, updateVendorCredentials);
router.get('/', protect, admin, getVendors);
router.get('/:id', protect, admin, getVendorById);
router.patch('/:id/status', protect, admin, updateVendorStatus);
router.put('/:id/commission', protect, admin, updateVendorCommission);
router.put('/:id', protect, admin, updateVendorProfile);

module.exports = router;

