import Box from "@mui/material/Box";
import type {CartItemType} from "../../../../types";
import {formatMoney} from "../../../../utils.ts";
import type {ICartAddress} from "./CartAddressForm.tsx";
import type {ICartPaymentData} from "./CartPaymentForm.tsx";
import {DEFAULT_SHIPPING_FEE} from "../../../../constants.ts";

interface IProps {
  items: CartItemType[];
  addressData: ICartAddress | null;
  paymentData: ICartPaymentData | null;
}

const CheckoutConfirmation = ({items, addressData, paymentData}: IProps) => {
  const cartTotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalAmount = DEFAULT_SHIPPING_FEE + cartTotal;

  if (!addressData || !paymentData) {
    return <Box p={5}>Please complete the address and payment details before confirming your order.</Box>;
  }

  return (
    <Box p={5} mb={1} border={'1px solid #eee'} borderRadius={'10px'}>
      <Box className={'font-bold text-2xl'} mb={2}>Order Confirmation</Box>

      <Box borderBottom={'1px solid #eee'} borderTop={'1px solid #eee'} py={2} mb={3}>
        <Box className={'font-medium text-xl'} mb={1}>Shipping Address</Box>
        <Box className={'text-gray-500 pb-2'}>Name: {addressData.firstName} {addressData.lastName}</Box>
        <Box className={'text-gray-500 pb-2'}>Address: {addressData.address}</Box>
        <Box className={'text-gray-500 pb-2'}>City: {addressData.city}</Box>
        <Box className={'text-gray-500 pb-2'}>Postal Code: {addressData.postalCode}</Box>
      </Box>

      <Box borderBottom={'1px solid #eee'} pb={2} mb={3}>
        <Box className={'font-medium text-xl'} mb={1}>Payment Details</Box>
        <Box className={'text-gray-500 pb-2'}>Card Name: {paymentData.cardName}</Box>
        <Box className={'text-gray-500 pb-2'}>Card Number: **** **** **** {paymentData.cardNumber.slice(-4)}</Box>
      </Box>

      <Box>
        <Box className={'font-medium text-xl'} mb={1}>Order Summary</Box>
        {items.map(item => (
          <Box key={item.productId} display="flex" justifyContent="space-between" mb={1}>
            <Box>{item.name} x {item.quantity}</Box>
            <Box className={'text-blue-800 font-medium'}>{formatMoney(item.price * item.quantity)}</Box>
          </Box>
        ))}
        <Box display="flex" justifyContent="space-between" mt={2} fontWeight="bold">
          <Box>Total</Box>
          <Box className={'text-blue-800 font-medium'}>{formatMoney(totalAmount)}</Box>
        </Box>
      </Box>
    </Box>
  );
};

export default CheckoutConfirmation;

