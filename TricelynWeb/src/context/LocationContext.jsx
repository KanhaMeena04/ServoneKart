import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import socketService from '../services/socket';

const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [hubs, setHubs] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(() => {
    try {
      const saved = localStorage.getItem('tricelyn_delivery_location');
      return saved ? JSON.parse(saved) : { id: 'default', name: 'Select Location', locality: 'Delhi NCR / Noida', eta: 'In minutes', serviceable: true };
    } catch (e) {
      return { id: 'default', name: 'Select Location', locality: 'Delhi NCR / Noida', eta: 'In minutes', serviceable: true };
    }
  });

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [userAddresses, setUserAddresses] = useState([]);

  // Fetch active Service Areas & Zones configured in Admin Panel / Backend DB
  const fetchActiveHubs = useCallback(async () => {
    try {
      const res = await api.get('/service-areas/active');
      const areas = res.data?.areas || [];
      if (areas.length > 0) {
        const dynamicHubs = areas.map((a, idx) => ({
          id: a._id || `sa-${idx}`,
          name: a.zone || a.city || 'Service Area',
          locality: [a.city, a.pincode].filter(Boolean).join(' - '),
          city: a.city || '',
          eta: '10-15 mins',
          serviceable: a.isServiceActive !== false,
          lat: a.coordinates?.lat || 28.6139,
          lng: a.coordinates?.lng || 77.2090,
        }));
        setHubs(dynamicHubs);
        setSelectedLocation((prev) => {
          if (!prev || prev.id === 'default' || prev.name === 'Select Location') {
            return dynamicHubs[0];
          }
          return prev;
        });
        return;
      }
      const zRes = await api.get('/zones');
      const zonesList = zRes.data?.zones || zRes.data?.data || (Array.isArray(zRes.data) ? zRes.data : []);
      if (zonesList.length > 0) {
        const dynamicHubs = zonesList.map((z, idx) => ({
          id: z._id || `zone-${idx}`,
          name: z.name || z.zone || 'Service Zone',
          locality: [z.city, z.pincode].filter(Boolean).join(' - '),
          city: z.city || '',
          eta: z.deliveryTime || 'In minutes',
          serviceable: z.isActive !== false && z.isServiceActive !== false,
          lat: z.coordinates?.lat || z.location?.coordinates?.[1] || 28.6139,
          lng: z.coordinates?.lng || z.location?.coordinates?.[0] || 77.2090,
        }));
        setHubs(dynamicHubs);
        setSelectedLocation((prev) => (!prev || prev.id === 'default' || prev.name === 'Select Location' ? dynamicHubs[0] : prev));
      } else {
        setHubs([]);
      }
    } catch (err) {
      console.warn('Could not load dynamic service areas:', err.message);
    }
  }, []);

  useEffect(() => {
    fetchActiveHubs();
    const unsub = socketService.onServiceAreasUpdate(() => {
      fetchActiveHubs();
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [fetchActiveHubs]);

  const setLocation = (hubOrAddress) => {
    setSelectedLocation(hubOrAddress);
    localStorage.setItem('tricelyn_delivery_location', JSON.stringify(hubOrAddress));
  };

  return (
    <LocationContext.Provider
      value={{
        selectedLocation,
        setLocation,
        isLocationModalOpen,
        setIsLocationModalOpen,
        hubs,
        userAddresses,
        setUserAddresses,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => useContext(LocationContext);
