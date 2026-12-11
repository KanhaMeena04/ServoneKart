import React, { useState, useEffect } from 'react';
import { TextField, Button, Typography, Switch, FormControlLabel } from '@mui/material';
import axios from 'axios';
import toast from 'react-hot-toast';
import { API_BASE_URL } from '../../../utils/utils';

const EmailSetting = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    enabled: true,
    smtpHost: '',
    smtpPort: 587,
    senderName: 'Tricelyn',
    senderEmail: '',
    notifyOnOrderPlaced: true,
    notifyOnRefund: true,
  });

  useEffect(() => {
    const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
    axios
      .get(`${API_BASE_URL}/api/settings`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        withCredentials: true,
      })
      .then((res) => {
        if (res.data?.emailConfig) {
          setFormData((prev) => ({ ...prev, ...res.data.emailConfig }));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === 'smtpPort' ? Number(value) || 587 : value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
      await axios.put(
        `${API_BASE_URL}/api/admin/settings`,
        {
          emailConfig: formData,
          emailEnable: formData.enabled ? 'Yes' : 'No',
        },
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          withCredentials: true,
        }
      );
      toast.success('Email configuration saved to database!');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to save email settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6 text-xs text-gray-500">Loading email settings...</div>;

  return (
    <div className="p-6 bg-gray-50 font-sans">
      <div className="bg-white rounded-md shadow-sm border border-gray-100 p-6 max-w-[1600px] mx-auto space-y-5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <Typography variant="subtitle1" className="font-bold text-gray-800">
            Email &amp; Transactional Mail Settings
          </Typography>
          <FormControlLabel
            control={
              <Switch
                checked={Boolean(formData.enabled)}
                onChange={(e) => setFormData((p) => ({ ...p, enabled: e.target.checked }))}
              />
            }
            label={<span className="text-xs font-semibold text-gray-700">{formData.enabled ? 'Enabled' : 'Disabled'}</span>}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="SMTP Host" name="smtpHost" value={formData.smtpHost || ''} onChange={handleChange} placeholder="smtp.gmail.com" />
          <InputField label="SMTP Port" name="smtpPort" type="number" value={formData.smtpPort || 587} onChange={handleChange} />
          <InputField label="Sender Name" name="senderName" value={formData.senderName || ''} onChange={handleChange} />
          <InputField label="Sender Email" name="senderEmail" value={formData.senderEmail || ''} onChange={handleChange} placeholder="care@tricelyn.com" />
        </div>

        <div className="flex flex-wrap gap-6">
          <FormControlLabel
            control={
              <Switch
                checked={Boolean(formData.notifyOnOrderPlaced)}
                onChange={(e) => setFormData((p) => ({ ...p, notifyOnOrderPlaced: e.target.checked }))}
                size="small"
              />
            }
            label={<span className="text-xs text-gray-700">Send Order Confirmation Emails</span>}
          />
          <FormControlLabel
            control={
              <Switch
                checked={Boolean(formData.notifyOnRefund)}
                onChange={(e) => setFormData((p) => ({ ...p, notifyOnRefund: e.target.checked }))}
                size="small"
              />
            }
            label={<span className="text-xs text-gray-700">Send Refund Notification Emails</span>}
          />
        </div>

        <div>
          <Button
            variant="contained"
            disabled={saving}
            onClick={handleSave}
            sx={{ backgroundColor: '#00a689', textTransform: 'none', minWidth: '140px' }}
          >
            {saving ? 'Saving...' : 'Save Email Settings'}
          </Button>
        </div>
      </div>
    </div>
  );
};

const InputField = ({ label, ...props }) => (
  <div className="flex flex-col gap-1">
    <Typography variant="caption" className="text-gray-500 font-medium">
      {label}
    </Typography>
    <TextField
      fullWidth
      size="small"
      variant="outlined"
      InputProps={{ style: { fontSize: '13px', color: '#4b5563' } }}
      {...props}
    />
  </div>
);

export default EmailSetting;
