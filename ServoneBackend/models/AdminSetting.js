const mongoose = require('mongoose');

const deliverySlabSchema = new mongoose.Schema({
  minDistanceKm: { type: Number, required: true, min: 0 },
  maxDistanceKm: { type: Number, required: true, min: 0 },
  fee: { type: Number, required: true, min: 0 },
  perKmFee: { type: Number, default: 0, min: 0 },
  isActive: { type: Boolean, default: true }
});

const AdminSettingSchema = new mongoose.Schema(
  {
    appName: { type: String, trim: true, default: 'Tricelyn' },
    platformMode: {
      type: String,
      enum: ['grocery', 'food', 'both'],
      default: 'grocery',
    },
    primaryVertical: { type: String, trim: true, default: 'grocery' },
    enableFoodDelivery: { type: Boolean, default: false },
    enableGroceryDelivery: { type: Boolean, default: true },
    showHeroBanner: { type: Boolean, default: false },
    showPromoBanner: { type: Boolean, default: true },
    isCodEnabled: { type: Boolean, default: true },
    metaTitle: { type: String, trim: true, default: 'Tricelyn - Instant Grocery & Hyperlocal Delivery' },
    metaDescription: { type: String, trim: true, default: 'Tricelyn | Multi-Vendor Quick Commerce Grocery Delivery' },
    estimatedDeliveryTime: { type: String, trim: true, default: 'In minutes' },
    deliveryHeadline: { type: String, trim: true, default: 'HYPERLOCAL EXPRESS • IN MINUTES' },
    deliverySubtext: { type: String, trim: true, default: 'Delivery in minutes to your door' },
    firstOrderFreeDelivery: { type: Boolean, default: true },
    firstOrderMinAmount: { type: Number, default: 0 },
    freeDeliveryMinAmount: { type: Number, default: 199 },
    iosAppLink: { type: String, trim: true, default: '' },
    androidAppLink: { type: String, trim: true, default: '' },
    siteEmail: { type: String, trim: true, default: 'care@tricelyn.com' },
    siteContact: { type: String, trim: true, default: '+91 731-4099880' },
    menuColors: { type: String, trim: true, default: '#0F62FE' },
    highlightColors: { type: String, trim: true, default: '#248C70' },
    adminCommission: { type: String, trim: true, default: '20' },
    restaurantCommission: { type: String, trim: true, default: '80' },
    globalGeofenceRadius: { type: String, trim: true, default: '5000' },
    defaultUnit: { type: String, trim: true, default: 'KM' },
    orderPrefix: { type: String, trim: true, default: 'TRC' },
    primaryLanguage: { type: String, trim: true, default: 'English' },
    secondaryLanguage: { type: String, trim: true, default: 'Hindi' },
    facebook: { type: String, trim: true, default: '' },
    instagram: { type: String, trim: true, default: '' },
    emailEnable: { type: String, trim: true, default: 'Yes' },
    smsEnable: { type: String, trim: true, default: 'Yes' },
    codEnable: { type: String, trim: true, default: 'Yes' },
    onlinePaymentEnable: { type: String, trim: true, default: 'Yes' },
    freeDeliveryEnable: { type: String, trim: true, default: 'Yes' },
    isTaxInclusive: { type: String, trim: true, default: 'Yes' },
    logoUrl: { type: String, trim: true, default: '' },
    contactEmail: { type: String, trim: true, default: '' },
    contactPhone: { type: String, trim: true, default: '' },
    termsUrl: { type: String, trim: true, default: '' },
    privacyUrl: { type: String, trim: true, default: '' },
    monthlyGmvTarget: { type: Number, default: 500000 },

    paymentGatewayConfig: {
      razorpayEnabled: { type: Boolean, default: true },
      razorpayMode: { type: String, enum: ['test', 'live'], default: 'test' },
      razorpayKeyId: { type: String, trim: true, default: '' },
      codEnabled: { type: Boolean, default: true },
      walletEnabled: { type: Boolean, default: true },
      upiEnabled: { type: Boolean, default: true },
    },

    emailConfig: {
      enabled: { type: Boolean, default: true },
      smtpHost: { type: String, trim: true, default: '' },
      smtpPort: { type: Number, default: 587 },
      senderName: { type: String, trim: true, default: 'Tricelyn' },
      senderEmail: { type: String, trim: true, default: 'noreply@tricelyn.com' },
      notifyOnOrderPlaced: { type: Boolean, default: true },
      notifyOnRefund: { type: Boolean, default: true },
    },

    taxSettingsConfig: {
      gstEnabled: { type: Boolean, default: true },
      defaultGstPercent: { type: Number, default: 5 },
      packagingGstPercent: { type: Number, default: 5 },
      deliveryGstPercent: { type: Number, default: 18 },
      pricesIncludeTax: { type: Boolean, default: true },
    },

    layoutConfig: {
      primaryColor: { type: String, trim: true, default: '#0145F2' },
      accentColor: { type: String, trim: true, default: '#248C70' },
      showStoreRatings: { type: Boolean, default: true },
      showDeliveryEta: { type: Boolean, default: true },
      cardsPerRowDesktop: { type: Number, default: 4 },
    },

    ncrNoidaDefaultSeeded: { type: Boolean, default: false },

    // Delivery Fee Configuration
    deliveryFeeConfig: {
      enabled: { type: Boolean, default: true },
      baseFee: { type: Number, default: 30 },
      baseDistanceKm: { type: Number, default: 3 },
      maxDeliveryRadiusKm: { type: Number, default: 12 },
      isFreeDeliveryEnabled: { type: Boolean, default: true },
      freeDeliveryThreshold: { type: Number, default: 500 },
      slabs: {
        type: [deliverySlabSchema],
        default: [
          { minDistanceKm: 0, maxDistanceKm: 3, fee: 30, perKmFee: 0, isActive: true },
          { minDistanceKm: 3, maxDistanceKm: 5, fee: 40, perKmFee: 0, isActive: true },
          { minDistanceKm: 5, maxDistanceKm: 8, fee: 60, perKmFee: 0, isActive: true },
          { minDistanceKm: 8, maxDistanceKm: 12, fee: 80, perKmFee: 0, isActive: true }
        ]
      }
    },

    // Surge Charges Configuration
    surgeConfig: {
      peakHour: {
        enabled: { type: Boolean, default: false },
        fee: { type: Number, default: 15 },
        startTime: { type: String, default: '12:00' },
        endTime: { type: String, default: '15:00' }
      },
      nightCharge: {
        enabled: { type: Boolean, default: false },
        fee: { type: Number, default: 25 },
        startTime: { type: String, default: '23:00' },
        endTime: { type: String, default: '06:00' }
      },
      rainCharge: {
        enabled: { type: Boolean, default: false },
        fee: { type: Number, default: 20 }
      },
      highDemandCharge: {
        enabled: { type: Boolean, default: false },
        fee: { type: Number, default: 15 }
      }
    },

    // Commission Configuration
    commissionConfig: {
      globalCommissionPercent: { type: Number, default: 20 },
      categoryCommissions: [{
        category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
        categoryName: { type: String },
        commissionPercent: { type: Number, required: true }
      }]
    },

    // Platform Fee Configuration
    platformFeeConfig: {
      enabled: { type: Boolean, default: true },
      type: { type: String, enum: ['fixed', 'percentage'], default: 'fixed' },
      fee: { type: Number, default: 5 },
      minFee: { type: Number, default: 5 },
      maxFee: { type: Number, default: 20 }
    },

    // Packaging Fee Configuration
    packagingFeeConfig: {
      enabled: { type: Boolean, default: true },
      globalPackagingFee: { type: Number, default: 10 }
    },

    // Rider Tip Configuration
    tipConfig: {
      enabled: { type: Boolean, default: true },
      options: { type: [Number], default: [5, 10, 20] }
    },

    // Tax Configuration (GST)
    taxConfig: {
      enabled: { type: Boolean, default: true },
      gstPercent: { type: Number, default: 5 }
    },

    // Self Pickup Master Configuration (Requirement 18)
    selfPickupConfig: {
      enabled: { type: Boolean, default: true },
      pickupCapacityPerHour: { type: Number, default: 20 },
      preparationBufferMins: { type: Number, default: 10 },
      gracePeriodMins: { type: Number, default: 15 },
      cancellationWindowMins: { type: Number, default: 5 },
      customerArrivalTimeoutMins: { type: Number, default: 30 }
    },

    // Rider Earning Configuration (Requirement 13)
    riderEarningConfig: {
      baseEarning: { type: Number, default: 20 },
      baseDistanceKm: { type: Number, default: 2 },
      perKmEarning: { type: Number, default: 8 },
      peakBonus: { type: Number, default: 10 },
      isPeakBonusActive: { type: Boolean, default: false },
      rainBonus: { type: Number, default: 15 },
      isRainBonusActive: { type: Boolean, default: false },
      nightBonus: { type: Number, default: 15 },
      isNightBonusActive: { type: Boolean, default: false }
    },

    // Order Timing & Cancellation Configuration (Platform-wide)
    orderTimingConfig: {
      cancellationWindowMins: { type: Number, default: 5 },
      riderPickupGracePeriodMins: { type: Number, default: 15 },
      selfPickupGracePeriodMins: { type: Number, default: 15 },
      preparationBufferMins: { type: Number, default: 10 }
    },

    // Settlement Cycle Configuration (Requirement 11)
    settlementConfig: {
      defaultCycle: { type: String, enum: ['T+1', 'T+2', 'T+3', 'Weekly', 'Custom'], default: 'T+2' },
      autoPayoutDay: { type: String, default: 'Sunday' }
    },

    // Customer Reward & Points Configuration (Requirement 8)
    rewardConfig: {
      enabled: { type: Boolean, default: true },
      rewardPercentage: { type: Number, default: 5 }, // 5% of order value
      minOrderAmountForReward: { type: Number, default: 0 },
      maxRewardPerOrder: { type: Number, default: 200 },
      creditToWallet: { type: Boolean, default: true } // Credit cashback to user wallet
    },

    // Cancellation Policy Configuration
    cancellationPolicy: {
      enabled: { type: Boolean, default: true },
      title: { type: String, default: 'Order Cancellation & Refund Policy' },
      windowMinutes: { type: Number, default: 2 },
      cancellationFee: { type: Number, default: 0 },
      policyText: {
        type: String,
        default: 'Orders can be cancelled free of charge within 2 minutes of placing or before the supermarket accepts the order. Once accepted and packed, standard cancellation charges may apply.'
      }
    },

    // Vendor B2B & Wholesale Configuration
    vendorB2BConfig: {
      enabled: { type: Boolean, default: true },
      minOrderQty: { type: Number, default: 10 },
      wholesaleDiscountPercent: { type: Number, default: 15 },
      b2bSettlementCycle: { type: String, default: 'Daily' },
      defaultCommissionPercent: { type: Number, default: 8 }
    },

    // In-App & Web Announcement Bar
    announcement: {
      enabled: { type: Boolean, default: true },
      text: { type: String, default: 'Welcome to TRICELYN • "Groceries in minutes, from your own Supermarket" • Fast, Fresh & Doorstep Delivery in minutes!' },
      color: { type: String, default: '#0B3EDB' }
    },

    // Dynamic GST Tax Invoice Configuration
    invoiceConfig: {
      brandName: { type: String, default: 'TRICELYN' },
      tagline: { type: String, default: 'Groceries in minutes, from your own supermarket' },
      legalEntityName: { type: String, default: 'Tricelyn Hyperlocal Commerce Pvt. Ltd.' },
      companyAddress: { type: String, default: 'Scheme 54, Vijay Nagar, Indore, MP - 452010' },
      gstin: { type: String, default: '23AABCT1234F1Z8' },
      fssai: { type: String, default: '11422850000123' },
      pan: { type: String, default: 'AABCT1234F' },
      supportEmail: { type: String, default: 'care@tricelyn.com' },
      supportPhone: { type: String, default: '+91 731-4099880' },
      supportHours: { type: String, default: '24/7 Live Customer Support' },
      invoicePrefix: { type: String, default: 'TRC-INV' },
      accentColor: { type: String, default: '#0055ff' },
      templateStyle: { type: String, enum: ['modern', 'classic', 'minimal'], default: 'modern' },
      showLogo: { type: Boolean, default: true },
      showTaxBreakup: { type: Boolean, default: true },
      showStoreDetails: { type: Boolean, default: true },
      showDeliveryPartner: { type: Boolean, default: true },
      customFooterNote: { type: String, default: 'This is a computer-generated invoice and requires no physical signature. Thank you for shopping with Tricelyn Quick Commerce!' },
      termsAndConditions: { type: String, default: '1. All disputes subject to Indore jurisdiction.\n2. Fresh produce & essentials eligible for instant doorstep inspection & return.\n3. Goods sold under Tricelyn freshness & quality guarantee.' },
      authorizedSignatoryLabel: { type: String, default: 'Authorized Signatory for Tricelyn Commerce' },
      signatureImageUrl: { type: String, default: '' }
    }
  },
  { timestamps: true }
);

AdminSettingSchema.statics.getSettings = async function() {
  let doc = await this.findOne({});
  if (!doc) {
    doc = await this.create({});
  }
  return doc;
};

module.exports = mongoose.model('AdminSetting', AdminSettingSchema);
