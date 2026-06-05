import React, {useState} from 'react';
import {Box, Button, FormControlLabel, Paper, Stack, Switch, TextField, Typography} from '@mui/material';
import {withAdminLayout} from '../../layouts/AdminLayout';
import {notifySuccess} from "../../notify.ts";

interface ISettings {
  // General
  siteName: string;
  siteEmail: string;
  siteLogo: string;

  // Commerce
  enableShipping: boolean;
  defaultShippingCost: number;
  enableStripe: boolean;
  stripeApiKey: string;
  lowStockThreshold: number;
  hideOutOfStock: boolean;

  // Security
  enablePasswordExpiration: boolean;
  enableSmsNotifications: boolean;
  enableEmailNotifications: boolean;
  enableCustomerLogin: boolean;
}

const AdminSettings = () => {
  const [settings, setSettings] = useState<ISettings>({
    siteName: 'E-commerce Platform',
    siteEmail: 'support@platform.com',
    siteLogo: '/logo.png',
    enableShipping: true,
    defaultShippingCost: 10,
    enableStripe: true,
    stripeApiKey: 'sk_test_...',
    lowStockThreshold: 5,
    hideOutOfStock: false,
    enablePasswordExpiration: false,
    enableSmsNotifications: true,
    enableEmailNotifications: true,
    enableCustomerLogin: true,
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value, type, checked} = event.target;
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSave = () => {
    notifySuccess('Settings saved successfully');
  };

  return (
    <Box p={4}>
      <Typography variant="h5" fontWeight={600} mb={3}>
        Platform Settings
      </Typography>

      <Stack spacing={4}>
        {/* General Settings */}
        <Paper elevation={2} sx={{p: 3}}>
          <Typography variant="h6" mb={2}>General Settings</Typography>
          <Stack spacing={2}>
            <TextField
              name="siteName"
              label="Site Name"
              value={settings.siteName}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              name="siteEmail"
              label="Contact Email"
              type="email"
              value={settings.siteEmail}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              name="siteLogo"
              label="Logo URL"
              value={settings.siteLogo}
              onChange={handleChange}
              fullWidth
              disabled
            />
          </Stack>
        </Paper>

        {/* Commerce Settings */}
        <Paper elevation={2} sx={{p: 3}}>
          <Typography variant="h6" mb={2}>Commerce Settings</Typography>
          <Stack spacing={2}>
            <FormControlLabel
              control={
                <Switch
                  name="enableShipping"
                  checked={settings.enableShipping}
                  onChange={handleChange}
                />
              }
              label="Enable Shipping"
            />
            <TextField
              name="defaultShippingCost"
              label="Default Shipping Cost"
              type="number"
              value={settings.defaultShippingCost}
              onChange={handleChange}
              disabled={!settings.enableShipping}
              fullWidth
            />
            <FormControlLabel
              control={
                <Switch
                  name="enableStripe"
                  checked={settings.enableStripe}
                  onChange={handleChange}
                />
              }
              label="Enable Stripe Payments"
            />
            <FormControlLabel
              control={
                <Switch
                  name="hideOutOfStock"
                  checked={settings.hideOutOfStock}
                  onChange={handleChange}
                />
              }
              label="Hide Out-of-Stock Products"
            />
          </Stack>
        </Paper>

        {/* Notifications Settings */}
        <Paper elevation={2} sx={{p: 3}}>
          <Typography variant="h6" mb={2}>Notifications</Typography>
          <Stack spacing={2}>
            <FormControlLabel
              control={
                <Switch
                  name="enableEmailNotifications"
                  checked={settings.enableEmailNotifications}
                  onChange={handleChange}
                />
              }
              label="Enable Email Notifications"
            />
            <FormControlLabel
              control={
                <Switch
                  name="enableSmsNotifications"
                  checked={settings.enableSmsNotifications}
                  onChange={handleChange}
                />
              }
              label="Enable SMS Notifications"
            />
          </Stack>
        </Paper>

        {/* Security Settings */}
        <Paper elevation={2} sx={{p: 3}}>
          <Typography variant="h6" mb={2}>Security Settings</Typography>
          <Stack spacing={2}>
            <FormControlLabel
              control={
                <Switch
                  name="enableCustomerLogin"
                  checked={settings.enableCustomerLogin}
                  onChange={handleChange}
                />
              }
              label="Enable Customer Login"
            />
            <FormControlLabel
              control={
                <Switch
                  name="enablePasswordExpiration"
                  checked={settings.enablePasswordExpiration}
                  onChange={handleChange}
                />
              }
              label="Enable Password Expiration"
            />
          </Stack>
        </Paper>

        <Box>
          <Button variant="contained" color="primary" onClick={handleSave}>
            Save Settings
          </Button>
        </Box>
      </Stack>
    </Box>
  );
};

export default withAdminLayout(AdminSettings);
