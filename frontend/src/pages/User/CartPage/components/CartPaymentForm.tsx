import Box from "@mui/material/Box";
import {Button, TextField} from "@mui/material";
import React, {useEffect, useState} from "react";

export interface ICartPaymentData {
  cardName: string;
  cardNumber: string;
  expiryDate: string;
  cvc: string;
}

interface IProps {
  onFormSubmit: (data: ICartPaymentData) => void;
}

const CartPaymentForm = ({onFormSubmit}: IProps) => {
  const [formData, setFormData] = useState<ICartPaymentData>({
    cardName: "",
    cardNumber: "",
    expiryDate: "",
    cvc: ""
  });
  const [errors, setErrors] = useState<Partial<ICartPaymentData>>({});

  const validate = () => {
    const newErrors: Partial<ICartPaymentData> = {};
    if (!formData.cardName) newErrors.cardName = "Name on card is required";
    if (!formData.cardNumber) newErrors.cardNumber = "Card number is required";
    if (!formData.expiryDate) newErrors.expiryDate = "Expiry date is required";
    if (!formData.cvc) newErrors.cvc = "CVC is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onFormSubmit(formData);
    }
  };

  // Mock data for initial form state
  useEffect(() => {
    const mockData: ICartPaymentData = {
      cardName: "John Doe",
      cardNumber: "4111111111111111",
      expiryDate: "12/25",
      cvc: "123"
    };
    setFormData(mockData);
  }, []);

  return (
    <Box p={5} mb={1} border={"1px solid #eee"} borderRadius={"10px"}>
      <Box className={'font-bold text-xl'}>PAYMENT METHOD</Box>
      <form onSubmit={handleSubmit}>
        <Box mt={2}>
          <TextField
            name="cardName"
            label="Name on Card"
            fullWidth
            margin="normal"
            value={formData.cardName}
            onChange={handleChange}
            error={!!errors.cardName}
            helperText={errors.cardName}
          />
          <TextField
            name="cardNumber"
            label="Card Number"
            fullWidth
            margin="normal"
            value={formData.cardNumber}
            onChange={handleChange}
            error={!!errors.cardNumber}
            helperText={errors.cardNumber}
            disabled
          />
          <TextField
            name="expiryDate"
            label="Expiry Date (MM/YY)"
            fullWidth
            margin="normal"
            value={formData.expiryDate}
            onChange={handleChange}
            error={!!errors.expiryDate}
            helperText={errors.expiryDate}
          />
          <TextField
            name="cvc"
            label="CVC"
            fullWidth
            margin="normal"
            value={formData.cvc}
            onChange={handleChange}
            error={!!errors.cvc}
            helperText={errors.cvc}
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

export default CartPaymentForm;
