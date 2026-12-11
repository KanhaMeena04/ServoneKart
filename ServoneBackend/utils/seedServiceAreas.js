const ServiceArea = require('../models/ServiceArea');
const City = require('../models/City');
const AdminSetting = require('../models/AdminSetting');

/**
 * Default Delhi NCR & Noida cities and zones seeded once into MongoDB
 * when `AdminSetting.ncrNoidaDefaultSeeded` is not yet true.
 */
const NCR_NOIDA_AREAS = [
  { state: 'Delhi', district: 'New Delhi', city: 'New Delhi', zone: 'Connaught Place', pincode: '110001', lat: 28.6315, lng: 77.2167 },
  { state: 'Delhi', district: 'South Delhi', city: 'New Delhi', zone: 'Saket', pincode: '110017', lat: 28.5245, lng: 77.2066 },
  { state: 'Delhi', district: 'South West Delhi', city: 'New Delhi', zone: 'Dwarka', pincode: '110075', lat: 28.5921, lng: 77.0460 },
  { state: 'Delhi', district: 'North West Delhi', city: 'New Delhi', zone: 'Rohini', pincode: '110085', lat: 28.7041, lng: 77.1025 },
  { state: 'Delhi', district: 'South East Delhi', city: 'New Delhi', zone: 'Lajpat Nagar', pincode: '110024', lat: 28.5677, lng: 77.2433 },
  { state: 'Delhi', district: 'Central Delhi', city: 'Delhi NCR', zone: 'Karol Bagh', pincode: '110005', lat: 28.6514, lng: 77.1907 },
  { state: 'Haryana', district: 'Gurugram', city: 'Delhi NCR', zone: 'Cyber City', pincode: '122002', lat: 28.4950, lng: 77.0895 },
  { state: 'Haryana', district: 'Faridabad', city: 'Delhi NCR', zone: 'Sector 15 Faridabad', pincode: '121007', lat: 28.4089, lng: 77.3178 },
  { state: 'Uttar Pradesh', district: 'Ghaziabad', city: 'Delhi NCR', zone: 'Indirapuram', pincode: '201014', lat: 28.6415, lng: 77.3714 },
  { state: 'Uttar Pradesh', district: 'Gautam Buddha Nagar', city: 'Noida', zone: 'Sector 18', pincode: '201301', lat: 28.5708, lng: 77.3261 },
  { state: 'Uttar Pradesh', district: 'Gautam Buddha Nagar', city: 'Noida', zone: 'Sector 62', pincode: '201309', lat: 28.6279, lng: 77.3649 },
  { state: 'Uttar Pradesh', district: 'Gautam Buddha Nagar', city: 'Noida', zone: 'Sector 63', pincode: '201307', lat: 28.6276, lng: 77.3812 },
  { state: 'Uttar Pradesh', district: 'Gautam Buddha Nagar', city: 'Noida', zone: 'Sector 137', pincode: '201305', lat: 28.5082, lng: 77.4090 },
  { state: 'Uttar Pradesh', district: 'Gautam Buddha Nagar', city: 'Noida', zone: 'Noida Extension', pincode: '201306', lat: 28.5834, lng: 77.4366 },
];

async function ensureNcrNoidaServiceAreas() {
  try {
    let settings = await AdminSetting.findOne({ singletonKey: 'default' });
    if (!settings) {
      settings = await AdminSetting.create({ singletonKey: 'default' });
    }
    if (settings.ncrNoidaDefaultSeeded) {
      return;
    }

    const zonesByCity = new Map();

    for (const item of NCR_NOIDA_AREAS) {
      await ServiceArea.findOneAndUpdate(
        {
          city: new RegExp(`^${item.city}$`, 'i'),
          zone: new RegExp(`^${item.zone}$`, 'i'),
        },
        {
          $setOnInsert: {
            state: item.state,
            district: item.district,
            city: item.city,
            zone: item.zone,
            pincode: item.pincode,
            isServiceActive: true,
            deliveryRadiusKm: 15,
            baseDeliveryFee: 25,
            minimumOrderValue: 99,
            peakCharge: 0,
            coordinates: { lat: item.lat, lng: item.lng },
          },
        },
        { upsert: true, new: true }
      );

      if (!zonesByCity.has(item.city)) {
        zonesByCity.set(item.city, { state: item.state, zones: [] });
      }
      const d = 0.025;
      zonesByCity.get(item.city).zones.push({
        name: item.zone,
        supportedVerticals: ['grocery', 'essentials', 'medicine', 'gifts_bakery'],
        isActive: true,
        polygon: {
          type: 'Polygon',
          coordinates: [[
            [item.lng - d, item.lat - d],
            [item.lng + d, item.lat - d],
            [item.lng + d, item.lat + d],
            [item.lng - d, item.lat + d],
            [item.lng - d, item.lat - d],
          ]],
        },
        center: { type: 'Point', coordinates: [item.lng, item.lat] },
      });
    }

    for (const [cityName, info] of zonesByCity.entries()) {
      const existingCity = await City.findOne({
        name: new RegExp(`^${cityName}$`, 'i'),
        country: 'India',
      });
      if (!existingCity) {
        await City.create({
          name: cityName,
          state: info.state,
          country: 'India',
          isActive: true,
          isDefault: cityName === 'Noida',
          slug: cityName.toLowerCase().replace(/\s+/g, '-'),
          zones: info.zones,
        });
      }
    }

    settings.ncrNoidaDefaultSeeded = true;
    await settings.save();
    console.log('✅ Seeded default Delhi NCR & Noida service areas and cities.');
  } catch (err) {
    console.warn('⚠️ Default NCR/Noida service area seed skipped:', err.message);
  }
}

module.exports = { ensureNcrNoidaServiceAreas, NCR_NOIDA_AREAS };
