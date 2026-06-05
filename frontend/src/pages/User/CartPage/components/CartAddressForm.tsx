import Box from "@mui/material/Box";
import {Button, TextField} from "@mui/material";
import React, {useEffect, useState} from "react";

export interface ICartAddress {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

interface IProps {
  onFormSubmit?: (data: ICartAddress) => void;
}

const CartAddressForm = ({onFormSubmit}: IProps) => {
  const [formData, setFormData] = useState<ICartAddress>({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

  const [errors, setErrors] = useState<Partial<ICartAddress>>({});

  const validate = () => {
    const newErrors: Partial<ICartAddress> = {};
    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.lastName) newErrors.lastName = "Last name is required";
    if (!formData.phoneNumber) newErrors.phoneNumber = "Phone number is required";
    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.city) newErrors.city = "City is required";
    if (!formData.state) newErrors.state = "State is required";
    if (!formData.postalCode) newErrors.postalCode = "Postal code is required";
    if (!formData.country) newErrors.country = "Country is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting form data:", formData);
    if (validate() && onFormSubmit) {
      onFormSubmit(formData);
    }
  };

  useEffect(() => {
    // generate mock data for initial form state
    setFormData({
      firstName: "John",
      lastName: "Doe",
      phoneNumber: "1234567890",
      address: "123 Main St",
      city: "Anytown",
      state: "CA",
      postalCode: "12345",
      country: "USA",
    });
  }, []);

  return (
    <Box p={5} mb={1} border={"1px solid #eee"} borderRadius={"10px"}>
      <Box className={'font-bold'}>SHIPPING</Box>
      <form onSubmit={handleSubmit}>
        <Box mt={2}>
          <Box display="flex" gap={2}>
            <TextField
              name="firstName"
              label="First Name"
              fullWidth
              margin="normal"
              value={formData.firstName}
              onChange={handleChange}
              error={!!errors.firstName}
              helperText={errors.firstName}
            />
            <TextField
              name="lastName"
              label="Last Name"
              fullWidth
              margin="normal"
              value={formData.lastName}
              onChange={handleChange}
              error={!!errors.lastName}
              helperText={errors.lastName}
            />
          </Box>
          <TextField
            name="phoneNumber"
            label="Phone Number"
            fullWidth
            margin="normal"
            value={formData.phoneNumber}
            onChange={handleChange}
            error={!!errors.phoneNumber}
            helperText={errors.phoneNumber}
          />
          <TextField
            name="address"
            label="Address"
            fullWidth
            margin="normal"
            value={formData.address}
            onChange={handleChange}
            error={!!errors.address}
            helperText={errors.address}
          />
          <Box display="flex" gap={2}>
            <TextField
              name="city"
              label="City"
              fullWidth
              margin="normal"
              value={formData.city}
              onChange={handleChange}
              error={!!errors.city}
              helperText={errors.city}
            />
            <TextField
              name="state"
              label="State"
              fullWidth
              margin="normal"
              value={formData.state}
              onChange={handleChange}
              error={!!errors.state}
              helperText={errors.state}
            />
            <TextField
              name="postalCode"
              label="Postal Code"
              fullWidth
              margin="normal"
              value={formData.postalCode}
              onChange={handleChange}
              error={!!errors.postalCode}
              helperText={errors.postalCode}
            />
          </Box>
          <TextField
            name="country"
            label="Country"
            fullWidth
            margin="normal"
            value={formData.country}
            onChange={handleChange}
            error={!!errors.country}
            helperText={errors.country}
          />
        </Box>
        <Box mt={2}>
          <Button type={'submit'} variant={'contained'}
                  className={"bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"}>
            Save and Continue
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default CartAddressForm;