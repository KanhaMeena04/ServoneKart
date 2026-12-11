import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Typography,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import axios from 'axios';
import toast from 'react-hot-toast';
import { API_BASE_URL } from '../../../utils/utils';

const PaymentSetting = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [config, setConfig] = useState({
    razorpayEnabled: true,
    razorpayMode: 'test',
    razorpayKeyId: '',
    codEnabled: true,
    walletEnabled: true,
    upiEnabled: true,
  });

  useEffect(() => {
    const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
    axios
      .get(`${API_BASE_URL}/api/settings`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        withCredentials: true,
      })
      .then((res) => {
        const gw = res.data?.paymentGatewayConfig;
        if (gw) {
          setConfig((prev) => ({
            ...prev,
            ...gw,
            codEnabled: res.data?.isCodEnabled !== undefined ? res.data.isCodEnabled : (gw.codEnabled !== false),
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
          paymentGatewayConfig: config,
          isCodEnabled: config.codEnabled,
          codEnable: config.codEnabled ? 'Yes' : 'No',
          onlinePaymentEnable: config.razorpayEnabled ? 'Yes' : 'No',
        },
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          withCredentials: true,
        }
      );
      toast.success('Payment gateway & method settings saved to database!');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to save payment settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6 text-xs text-gray-500">Loading payment settings...</div>;

  return (
    <div className="p-6 bg-gray-50 font-sans">
      <div className="flex flex-col lg:flex-row gap-6 max-w-[1600px] mx-auto">
        <div className="flex-1 bg-white rounded-md border border-[#00a689] shadow-sm overflow-hidden">
          <div className="flex justify-between items-center p-3 border-b border-gray-100 bg-white">
            <Typography variant="caption" className="font-bold text-gray-700">
              Razorpay &amp; Online Payments
            </Typography>
            <CheckCircleIcon className="text-[#00a689]" fontSize="small" />
          </div>

          <div className="p-6 space-y-4">
            <FormControlLabel
              control={
                <Switch
                  checked={Boolean(config.razorpayEnabled)}
                  onChange={(e) => setConfig({ ...config, razorpayEnabled: e.target.checked })}
                />
              }
              label={<span className="text-xs font-semibold text-gray-700">Enable Online Payments (Razorpay)</span>}
            />

            <div className="grid grid-cols-3 items-center gap-4">
              <Typography variant="caption" className="text-gray-500">Gateway Mode</Typography>
              <div className="col-span-2">
                <Select
                  fullWidth
                  size="small"
                  value={config.razorpayMode || 'test'}
                  onChange={(e) => setConfig({ ...config, razorpayMode: e.target.value })}
                >
                  <MenuItem value="test">Test / Sandbox</MenuItem>
                  <MenuItem value="live">Live Production</MenuItem>
                </Select>
              </div>
            </div>

            <InputField
              label="Razorpay Key ID"
              value={config.razorpayKeyId || ''}
              onChange={(e) => setConfig({ ...config, razorpayKeyId: e.target.value })}
            />

            <div className="pt-2">
              <Button
                variant="contained"
                disabled={saving}
                onClick={handleSave}
                sx={{ backgroundColor: '#00a689', '&:hover': { backgroundColor: '#1c6d57' }, textTransform: 'none' }}
              >
                {saving ? 'Saving...' : 'Save Payment Settings'}
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 bg-white rounded-md border border-gray-200 shadow-sm overflow-hidden h-fit">
          <div className="p-3 border-b border-gray-100 bg-white">
            <Typography variant="caption" className="font-bold text-gray-700">
              Accepted Checkout Payment Methods
            </Typography>
          </div>

          <div className="p-6 space-y-3 flex flex-col">
            <FormControlLabel
              control={
                <Switch
                  checked={Boolean(config.codEnabled)}
                  onChange={(e) => setConfig({ ...config, codEnabled: e.target.checked })}
                />
              }
              label={<span className="text-xs font-semibold text-gray-700">Cash on Delivery (COD)</span>}
            />
            <FormControlLabel
              control={
                <Switch
                  checked={Boolean(config.upiEnabled)}
                  onChange={(e) => setConfig({ ...config, upiEnabled: e.target.checked })}
                />
              }
              label={<span className="text-xs font-semibold text-gray-700">UPI Payments</span>}
            />
            <FormControlLabel
              control={
                <Switch
                  checked={Boolean(config.walletEnabled)}
                  onChange={(e) => setConfig({ ...config, walletEnabled: e.target.checked })}
                />
              }
              label={<span className="text-xs font-semibold text-gray-700">Customer Wallet Payments</span>}
            />
            <div className="pt-2">
              <Button
                variant="contained"
                disabled={saving}
                onClick={handleSave}
                sx={{ backgroundColor: '#0145F2', textTransform: 'none' }}
              >
                {saving ? 'Saving...' : 'Update Payment Methods'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InputField = ({ label, value, onChange }) => (
  <div className="grid grid-cols-3 items-center gap-4">
    <Typography variant="caption" className="text-gray-500 whitespace-nowrap">
      {label}
    </Typography>
    <div className="col-span-2">
      <TextField
        fullWidth
        size="small"
        value={value}
        onChange={onChange}
        variant="outlined"
        placeholder="rzp_live_..."
        InputProps={{ style: { fontSize: '12px', height: '32px' } }}
      />
    </div>
  </div>
);

export default PaymentSetting;
