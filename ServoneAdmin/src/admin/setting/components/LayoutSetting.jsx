import React, { useState, useEffect } from 'react';
import { Switch, Button, TextField, Typography, FormControlLabel } from '@mui/material';
import axios from 'axios';
import toast from 'react-hot-toast';
import { API_BASE_URL } from '../../../utils/utils';

const LayoutSetting = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [layoutConfig, setLayoutConfig] = useState({
    primaryColor: '#0145F2',
    accentColor: '#248C70',
    showStoreRatings: true,
    showDeliveryEta: true,
    cardsPerRowDesktop: 4,
  });

  useEffect(() => {
    const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
    axios
      .get(`${API_BASE_URL}/api/settings`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        withCredentials: true,
      })
      .then((res) => {
        if (res.data?.layoutConfig) {
          setLayoutConfig((prev) => ({ ...prev, ...res.data.layoutConfig }));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
      await axios.put(
        `${API_BASE_URL}/api/admin/settings`,
        {
          layoutConfig,
          menuColors: layoutConfig.primaryColor,
          highlightColors: layoutConfig.accentColor,
        },
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          withCredentials: true,
        }
      );
      toast.success('Storefront layout & theme settings saved!');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to save layout settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6 text-xs text-gray-500">Loading layout settings...</div>;

  return (
    <div className="p-6 bg-gray-50 font-sans">
      <div className="max-w-[1600px] mx-auto bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-5">
        <Typography variant="subtitle1" className="font-bold text-gray-800">
          Storefront Layout &amp; Theme Settings
        </Typography>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Primary Theme Color"
            size="small"
            value={layoutConfig.primaryColor || '#0145F2'}
            onChange={(e) => setLayoutConfig((p) => ({ ...p, primaryColor: e.target.value }))}
          />
          <TextField
            label="Accent Highlight Color"
            size="small"
            value={layoutConfig.accentColor || '#248C70'}
            onChange={(e) => setLayoutConfig((p) => ({ ...p, accentColor: e.target.value }))}
          />
          <TextField
            label="Desktop Cards Per Row"
            type="number"
            size="small"
            value={layoutConfig.cardsPerRowDesktop || 4}
            onChange={(e) => setLayoutConfig((p) => ({ ...p, cardsPerRowDesktop: Number(e.target.value) || 4 }))}
          />
        </div>

        <div className="flex flex-wrap gap-6">
          <FormControlLabel
            control={
              <Switch
                checked={Boolean(layoutConfig.showStoreRatings)}
                onChange={(e) => setLayoutConfig((p) => ({ ...p, showStoreRatings: e.target.checked }))}
              />
            }
            label={<span className="text-xs text-gray-700">Show Store Ratings</span>}
          />
          <FormControlLabel
            control={
              <Switch
                checked={Boolean(layoutConfig.showDeliveryEta)}
                onChange={(e) => setLayoutConfig((p) => ({ ...p, showDeliveryEta: e.target.checked }))}
              />
            }
            label={<span className="text-xs text-gray-700">Show Delivery ETA Badges</span>}
          />
        </div>

        <div>
          <Button
            variant="contained"
            disabled={saving}
            onClick={handleSave}
            sx={{ backgroundColor: '#00a689', textTransform: 'none' }}
          >
            {saving ? 'Saving...' : 'Save Layout Settings'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LayoutSetting;
