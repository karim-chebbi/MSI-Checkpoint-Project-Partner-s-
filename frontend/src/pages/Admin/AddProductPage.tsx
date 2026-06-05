import React, {useState} from 'react';
import ApiService from '../../services/ApiService';
import type {ProductCategoryNames} from "../../types";
import {withAdminLayout} from "../../layouts/AdminLayout.tsx";
import {Box, Button, FormControl, InputLabel, MenuItem, Select, TextField} from '@mui/material';
import {COLORS, POPULAR_BRANDS, PRODUCT_CATEGORIES, PRODUCT_IMAGE_PLACEHOLDER} from '../../constants';
import {notifyError, notifySuccess} from "../../notify.ts";
import {Link} from 'react-router';

const defaultFormData = {
  name: '',
  description: '',
  price: '',
  category: '',
  image: PRODUCT_IMAGE_PLACEHOLDER,
  stock: '',
  brand: ''
}

const AddProductPage: React.FC = () => {
  const [form, setForm] = useState(defaultFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleCategoryChange = (e: any) => {
    setForm({...form, category: e.target.value as string});
  }

  const handleBrandChange = (e: any) => {
    setForm({...form, brand: e.target.value as string});
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const {image, ...formData} = form;
      await ApiService.createProduct({
        ...formData,
        images: [image],
        category: form.category.toUpperCase() as ProductCategoryNames,
        price: parseFloat(form.price),
        stock: parseInt(form.stock, 10)
      });
      notifySuccess('Product added successfully!');
      setForm(defaultFormData);
    } catch (err: any) {
      notifyError('Failed to add product');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="max-w-xl mx-auto p-4 pb-20">
      <Box mb={8}>
        <Button>
          <Link to={'/admin/products'}>Back to Products</Link>
        </Button>
      </Box>
      <h2 className="text-2xl font-bold mb-4">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Product Name"
          label="Product Name"
          required
          fullWidth
          margin="normal"
        />
        <TextField
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          label="Description"
          required
          fullWidth
          multiline
          minRows={2}
          margin="normal"
        />
        <TextField
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          label="Price"
          type="number"
          inputProps={{min: "0", step: "0.01"}}
          required
          fullWidth
          margin="normal"
        />
        <FormControl fullWidth margin="normal" required>
          <InputLabel id="category-label">Category</InputLabel>
          <Select
            labelId="category-label"
            name="category"
            value={form.category}
            onChange={handleCategoryChange}
            label="Category"
          >
            {PRODUCT_CATEGORIES.map((category) => (
              <MenuItem key={category} value={category}>
                {category.replace(/_/g, ' ')}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="Image URL"
          label="Image URL"
          fullWidth
          margin="normal"
          disabled
        />
        <TextField
          name="stock"
          value={form.stock}
          onChange={handleChange}
          placeholder="Stock"
          label="Stock"
          type="number"
          inputProps={{min: "0"}}
          required
          fullWidth
          margin="normal"
        />
        <FormControl fullWidth margin="normal" required>
          <InputLabel id="brand-label">Brand</InputLabel>
          <Select
            labelId="brand-label"
            name="brand"
            value={form.brand}
            onChange={handleBrandChange}
            label="Brand"
          >
            {POPULAR_BRANDS.map((brand) => (
              <MenuItem key={brand} value={brand}>
                {brand.replace(/_/g, ' ')}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button
          fullWidth
          variant="contained"
          size={'large'}
          type="submit"
          sx={{background: COLORS.primary, height: '48px', marginTop: '16px'}}
          className="text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add Product'}
        </Button>
        {error && <Box className="text-red-600">{error}</Box>}
        {success && <Box className="text-green-600">{success}</Box>}
      </form>
    </Box>
  );
};

export default withAdminLayout(AddProductPage);
