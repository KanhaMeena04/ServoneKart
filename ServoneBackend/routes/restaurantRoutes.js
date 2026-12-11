const express = require('express');
const router = express.Router();
const { protect, optionalAuth, admin, restaurantOwner } = require('../middleware/authMiddleware');
const { upload } = require('../utils/upload');
const { getMenu } = require('../controllers/menuController');
const {
  getAllRestaurants,
  getRestaurantById,
  applyForRestaurant,
  adminCreateRestaurant,
  getPendingRestaurants,
  approveRestaurant,
  rejectRestaurant,
  updateRestaurant,
  requestRestaurantProfileUpdate,
  verifyRestaurantProfileUpdate,
  getAllRestaurantsForAdmin,
  getAllRestaurantsNameForAdmin,
  deleteRestaurant,
  getActiveRestaurantsForAdmin,
  toggleFavorite,
  updateDocuments,
  updateBankDetails,
  getMyRestaurant,
  getDashboard,
  getAnalyticsDashboard,
  updateSettings,
  financeSummary,
  bestSellers,
  settlementReport,
  getOrderInvoice,
  verifyRestaurantDocuments,
  getAllApprovedRestaurantsForAdmin,
  getRestaurantProductById,
  getRestaurantByIdAdmin,
  getRestaurantWalletEarnings,
  vendorSendOtp,
  vendorVerifyOtp,
  vendorLoginWithPin,
  adminSetVendorPin,
  getRestaurantStatusCheck,
  getRestaurantProfileById,
  toggleRestaurantActive,
  vendorAddMenuItem,
  vendorBulkImportMenuItems,
  vendorEditMenuItem,
  vendorToggleMenuItem,
  vendorDeleteMenuItem,
  getOrderHistory,
  getDashboardStats,
  deleteAccount,
  getVendorInvoiceSettings,
  updateVendorInvoiceSettings,
  getAllStoresInvoiceSettings
} = require('../controllers/restaurantController');
const {
  createOwnerPromocode,
  getOwnerPromocodes,
  getOwnerPromocodeById,
  updateOwnerPromocode,
  deleteOwnerPromocode
} = require('../controllers/promocodeController');

router.get('/', getAllRestaurants);
router.get('/list', getAllRestaurants);
router.get('/search', optionalAuth, getAllRestaurants);
router.get('/suggestions', require('../controllers/searchController').getSuggestions);
router.get('/menu/:restaurantId', optionalAuth, getMenu);
router.get('/status/check', getRestaurantStatusCheck);
router.get('/:id/status', getRestaurantStatusCheck);
router.post('/send-otp', vendorSendOtp);
router.post('/verify-otp', vendorVerifyOtp);
router.post('/login-with-pin', vendorLoginWithPin);
router.post('/vendor/login-with-pin', vendorLoginWithPin);
router.get('/profile', protect, restaurantOwner, getMyRestaurant);
router.get('/vendor/profile/:id', optionalAuth, getRestaurantProfileById);
router.put('/vendor/profile/:id', optionalAuth, upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'bannerImage', maxCount: 1 },
  { name: 'images', maxCount: 6 }
]), updateRestaurant);
router.get('/:id/profile', protect, getRestaurantProfileById);
router.get('/:id/order-history', protect, getOrderHistory);
router.get('/:id/dashboard-stats', protect, getDashboardStats);
router.post('/vendor/delete-account', protect, deleteAccount);
router.put('/:id/toggle-active', optionalAuth, toggleRestaurantActive);
router.post('/vendor/menu/add/:id', optionalAuth, vendorAddMenuItem);
router.post('/vendor/menu/bulk-import/:id', optionalAuth, vendorBulkImportMenuItems);
router.put('/vendor/menu/edit/:restId/:itemId', optionalAuth, vendorEditMenuItem);
router.put('/:restId/menu/:itemId', optionalAuth, vendorEditMenuItem);
router.patch('/vendor/menu/toggle/:restId/:itemId', optionalAuth, vendorToggleMenuItem);
router.post('/:restId/menu/:itemId/request-delete', optionalAuth, vendorDeleteMenuItem);
router.delete('/:restId/menu/:itemId', optionalAuth, vendorDeleteMenuItem);
router.get('/:id/details', protect, getRestaurantProductById);
router.post('/apply', upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'bannerImage', maxCount: 1 },
  { name: 'images', maxCount: 6 },
  { name: 'licenseFrontImage', maxCount: 1 },
  { name: 'licenseBackImage', maxCount: 1 },
  { name: 'panImage', maxCount: 1 },
  { name: 'gstImage', maxCount: 1 },
  { name: 'tradeLicenseImage', maxCount: 1 },
  { name: 'vatImage', maxCount: 1 }
]), applyForRestaurant);
router.get('/profile', protect, restaurantOwner, getMyRestaurant);
router.put('/:id', protect, restaurantOwner, upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'bannerImage', maxCount: 1 },
  { name: 'images', maxCount: 6 }
]), updateRestaurant);
router.post('/:id/request-update', protect, restaurantOwner, requestRestaurantProfileUpdate);
router.post('/:id/verify-update', protect, restaurantOwner, verifyRestaurantProfileUpdate);
router.put('/:id/documents', protect, restaurantOwner, upload.fields([
  { name: 'licenseFrontImage', maxCount: 1 },
  { name: 'licenseBackImage', maxCount: 1 },
  { name: 'panImage', maxCount: 1 },
  { name: 'gstImage', maxCount: 1 },
  { name: 'tradeLicenseImage', maxCount: 1 },
  { name: 'vatImage', maxCount: 1 }
]), updateDocuments);
router.put('/:id/bank', protect, restaurantOwner, updateBankDetails);
router.get('/dashboard', protect, restaurantOwner, getDashboard);
router.get('/dashboard/analytics', protect, restaurantOwner, getAnalyticsDashboard);
router.put('/:id/settings', protect, restaurantOwner, updateSettings);
router.get('/finance/summary', protect, restaurantOwner, financeSummary);
router.get('/finance/wallet', protect, restaurantOwner, getRestaurantWalletEarnings);
router.get('/finance/bestsellers', protect, restaurantOwner, bestSellers);
router.get('/finance/settlement', protect, restaurantOwner, settlementReport);
router.get('/finance/order/:orderId/invoice', protect, restaurantOwner, getOrderInvoice);
// Vendor & Admin Store Invoice Configuration Routes
router.get('/invoice-settings', protect, restaurantOwner, getVendorInvoiceSettings);
router.put('/invoice-settings', protect, restaurantOwner, updateVendorInvoiceSettings);
router.get('/admin/all-invoice-settings', protect, admin, getAllStoresInvoiceSettings);
router.get('/admin/:id/invoice-settings', protect, admin, getVendorInvoiceSettings);
router.put('/admin/:id/invoice-settings', protect, admin, updateVendorInvoiceSettings);

router.post('/promocode', protect, restaurantOwner, upload.single('image'), createOwnerPromocode);
router.get('/promocode', protect, restaurantOwner, getOwnerPromocodes);
router.get('/promocode/:id', protect, restaurantOwner, getOwnerPromocodeById);
router.put('/promocode/:id', protect, restaurantOwner, upload.single('image'), updateOwnerPromocode);
router.delete('/promocode/:id', protect, restaurantOwner, deleteOwnerPromocode);
router.post('/:id/offers', protect, restaurantOwner, async (req, res) => {
  try {
    const Promocode = require('../models/Promocode');
    const { title, code, discountPercent, discountValue, offerType, maxDiscount, minOrder, description } = req.body || {};
    if (!title || !code) {
      return res.status(400).json({ success: false, message: 'Offer title and code are required' });
    }
    const existing = await Promocode.findOne({ code: String(code).trim().toUpperCase() });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Promo code already exists' });
    }
    const promo = await Promocode.create({
      title: String(title).trim(),
      description: String(description || `${title} store offer`).trim(),
      code: String(code).trim().toUpperCase(),
      restaurant: req.params.id,
      offerType: offerType || 'percent',
      discountValue: Number(discountPercent ?? discountValue ?? 10) || 10,
      maxDiscountAmount: Number(maxDiscount || 100),
      minOrderValue: Number(minOrder || 0),
      fundingSource: 'RESTAURANT',
      restaurantSharePercent: 100,
      adminSharePercent: 0,
      availableFrom: new Date(),
      expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      status: 'active',
    });
    return res.status(201).json({ success: true, message: 'Store offer created', data: promo });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});
router.post('/admin/create', protect, admin, upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'bannerImage', maxCount: 1 },
  { name: 'images', maxCount: 6 },
  { name: 'licenseFrontImage', maxCount: 1 },
  { name: 'licenseBackImage', maxCount: 1 },
  { name: 'panImage', maxCount: 1 },
  { name: 'gstImage', maxCount: 1 },
  { name: 'tradeLicenseImage', maxCount: 1 },
  { name: 'vatImage', maxCount: 1 }
]), adminCreateRestaurant);
router.get('/admin/pending', protect, admin, getPendingRestaurants);
router.put('/admin/:id/bank', protect, admin, updateBankDetails);
router.put('/admin/:id', protect, admin, upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'bannerImage', maxCount: 1 },
  { name: 'images', maxCount: 6 }
]), updateRestaurant);
router.put('/admin/:id/documents', protect, admin, upload.fields([
  { name: 'licenseFrontImage', maxCount: 1 },
  { name: 'licenseBackImage', maxCount: 1 },
  { name: 'panImage', maxCount: 1 },
  { name: 'gstImage', maxCount: 1 },
  { name: 'tradeLicenseImage', maxCount: 1 },
  { name: 'vatImage', maxCount: 1 }
]), updateDocuments);
router.put('/admin/approve/:id', protect, admin, approveRestaurant);
router.put('/admin/reject/:id', protect, admin, rejectRestaurant);
router.put('/admin/:id/set-pin', protect, admin, adminSetVendorPin);
router.get('/admin/list', protect, admin, getAllRestaurantsForAdmin);
router.get('/admin/all', protect, admin, getAllRestaurantsForAdmin);
router.get('/admin/approvedlist', protect, admin, getAllApprovedRestaurantsForAdmin);
router.get('/admin/listName', protect, admin, getAllRestaurantsNameForAdmin);
router.get('/admin/list/active', protect, admin, getActiveRestaurantsForAdmin);
router.put('/admin/verify/:id', protect, admin, verifyRestaurantDocuments);
router.get('/admin/:id', protect, admin, getRestaurantByIdAdmin);
router.get('/details/:id', getRestaurantById);
router.get('/:id', getRestaurantById);
router.post('/:id/favorite', protect, toggleFavorite);
router.delete('/:id', deleteRestaurant);
module.exports = router;

