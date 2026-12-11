import React, { useState, useEffect } from 'react';
import { TextField, Button, Typography, Switch, FormControlLabel } from '@mui/material';
import axios from 'axios';
import toast from 'react-hot-toast';
import { API_BASE_URL } from '../../../utils/utils';

const TaxSetting = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [taxConfig, setTaxConfig] = useState({
    gstEnabled: true,
    defaultGstPercent: 5,
    packagingGstPercent: 5,
    deliveryGstPercent: 18,
    pricesIncludeTax: true,
  });

  useEffect(() => {
    const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
    axios
      .get(`${API_BASE_URL}/api/settings`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        withCredentials: true,
      })
      .then((res) => {
        if (res.data?.taxSettingsConfig) {
          setTaxConfig((prev) => ({ ...prev, ...res.data.taxSettingsConfig }));
        } else if (res.data?.taxConfig) {
          setTaxConfig((prev) => ({
            ...prev,
            gstEnabled: res.data.taxConfig.enabled !== false,
            defaultGstPercent: Number(res.data.taxConfig.gstPercent ?? 5),
          }));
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
          taxSettingsConfig: taxConfig,
          taxConfig: {
            enabled: Boolean(taxConfig.gstEnabled),
            gstPercent: Number(taxConfig.defaultGstPercent || 0),
          },
          isTaxInclusive: taxConfig.pricesIncludeTax ? 'Yes' : 'No',
        },
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          withCredentials: true,
        }
      );
      toast.success('Tax & GST settings saved to database!');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to save tax settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6 text-xs text-gray-500">Loading tax settings...</div>;

  return (
    <div className="p-6 bg-gray-50 font-sans">
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-6 max-w-[1600px] mx-auto space-y-5">
        <div className="flex justify-between items-center border-b border-gray-100 pb-3">
          <div>
            <Typography variant="subtitle1" className="font-bold text-gray-800">
              Global GST &amp; Tax Configuration
            </Typography>
            <Typography variant="caption" className="text-gray-400">
              Applies to order billing, invoices, and merchant settlements.
            </Typography>
          </div>
          <FormControlLabel
            control={
              <Switch
                checked={Boolean(taxConfig.gstEnabled)}
                onChange={(e) => setTaxConfig((p) => ({ ...p, gstEnabled: e.target.checked }))}
              />
            }
            label={<span className="text-xs font-semibold text-gray-700">{taxConfig.gstEnabled ? 'GST Active' : 'GST Off'}</span>}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Default Item GST (%)"
            type="number"
            size="small"
            value={taxConfig.defaultGstPercent}
            onChange={(e) => setTaxConfig((p) => ({ ...p, defaultGstPercent: Number(e.target.value) }))}
          />
          <TextField
            label="Packaging GST (%)"
            type="number"
            size="small"
            value={taxConfig.packagingGstPercent}
            onChange={(e) => setTaxConfig((p) => ({ ...p, packagingGstPercent: Number(e.target.value) }))}
          />
          <TextField
            label="Delivery Fee GST (%)"
            type="number"
            size="small"
            value={taxConfig.deliveryGstPercent}
            onChange={(e) => setTaxConfig((p) => ({ ...p, deliveryGstPercent: Number(e.target.value) }))}
          />
        </div>

        <div>
          <FormControlLabel
            control={
              <Switch
                checked={Boolean(taxConfig.pricesIncludeTax)}
                onChange={(e) => setTaxConfig((p) => ({ ...p, pricesIncludeTax: e.target.checked }))}
              />
            }
            label={<span className="text-xs text-gray-700">Catalog prices are tax-inclusive</span>}
          />
        </div>

        <div>
          <Button
            variant="contained"
            disabled={saving}
            onClick={handleSave}
            sx={{ backgroundColor: '#00a689', textTransform: 'none' }}
          >
            {saving ? 'Saving...' : 'Save Tax Settings'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TaxSetting;
