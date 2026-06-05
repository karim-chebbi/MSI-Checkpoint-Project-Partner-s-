import {useEffect, useState} from "react";
import {Box, Button} from "@mui/material";
import {useNavigate} from "react-router-dom";

import type {CartItemType, CheckoutDto} from "../../../types";
import {withDefaultLayout} from "../../../layouts/DefaultLayout";
import CartItemRow from "./components/CartItemRow";
import ApiService from "../../../services/ApiService";
import Loader from "../../../components/Loader";
import cartImage from '../../../assets/images/cart.png';
import {formatMoney} from "../../../utils.ts";
import useCartData from "../../../hooks/useCartData";
import {notifyError, notifySuccess} from "../../../notify.ts";
import CartAddressForm, {type ICartAddress} from "./components/CartAddressForm.tsx";
import CartPaymentForm, {type ICartPaymentData} from "./components/CartPaymentForm.tsx";
import CheckoutConfirmation from "./components/CheckoutConfirmation.tsx";
import {DEFAULT_SHIPPING_FEE} from "../../../constants.ts";
import useAuth from "../../../hooks/useAuth.ts";

const CartSteps = {
  INITIAL: 'initial',
  ADDRESS: 'address',
  PAYMENT: 'payment',
  CONFIRMATION: 'confirmation'
}

const CartPage = () => {
  const {loading: isLoadingCart, isUpdating, refreshCart, totalAmount, items} = useCartData();
  const navigate = useNavigate();
  const {user} = useAuth();
  const [currentStep, setCurrentStep] = useState<string>(CartSteps.INITIAL);
  const [addressData, setAddressData] = useState<ICartAddress | null>(null);
  const [paymentData, setPaymentData] = useState<ICartPaymentData | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const itemsTotal = totalAmount || 0; // Assuming the total amount is part of the cart data
  const shippingCost = itemsTotal ? DEFAULT_SHIPPING_FEE : 0; // Example shipping cost can be dynamic
  const totalAmountDue = itemsTotal + shippingCost; // Total amount including shipping

  const backToProductsList = () => {
    navigate('/products');
  }

  const updateCartItem = async (productId: string, quantity: number) => {
    if (isUpdating) {
      console.warn("Cart is currently being updated. Please wait.");
      return; // Prevent further updates if already updating
    }

    try {
      await ApiService.updateCartItem(productId, quantity);
      await refreshCart();
      notifySuccess('Cart updated successfully');
    } catch (e) {
      console.error("Error updating cart item:", e);
      notifyError('Error updating cart item');
    }
  }

  const deleteCartItem = async (productId: string) => {
    if (isUpdating) {
      console.warn("Cart is currently being updated. Please wait.");
      return; // Prevent further updates if already updating
    }

    try {
      await ApiService.updateCartItem(productId, 0);
      await refreshCart();
      notifySuccess('Item removed from cart successfully');
    } catch (e) {
      console.error("Error deleting cart item:", e);
      notifyError('Error removing item from cart');
    }
  }

  const handleAddressSubmit = (data: any) => {
    setAddressData(data);
    setCurrentStep(CartSteps.PAYMENT);
  };

  const handlePaymentSubmit = (data: any) => {
    setPaymentData(data);
    setCurrentStep(CartSteps.CONFIRMATION);
  };

  const completeOrder = async () => {
    if (!addressData || !paymentData) {
      notifyError('Please complete all steps before placing the order');
      return;
    }

    const dto: CheckoutDto = {
      userEmail: user!.email,
      shippingAddress: {
        street: addressData.address,
        city: addressData.city,
        state: addressData.state,
        postalCode: addressData.postalCode,
        country: addressData.country
      },
      paymentMethod: 'CREDIT_CARD',
      shippingFee: shippingCost,
      notes: ''
    };

    try {
      setIsProcessing(true);
      await ApiService.createOrder(dto);
      notifySuccess('Order placed successfully');
      setCurrentStep(CartSteps.INITIAL);
      await refreshCart();
      navigate('/orders'); // Redirect to order page after order is placed successfully
    } catch (error) {
      console.error("Error placing order:", error);
      notifyError('Error placing order');
    } finally {
      setIsProcessing(false);
    }
  }

  const handleCheckout = () => {
    if (currentStep === CartSteps.INITIAL) {
      setCurrentStep(CartSteps.ADDRESS);
      return;
    }

    if (currentStep === CartSteps.ADDRESS && addressData) {
      setCurrentStep(CartSteps.PAYMENT);
      return;
    }

    if (currentStep === CartSteps.PAYMENT && paymentData) {
      setCurrentStep(CartSteps.CONFIRMATION);
      return;
    }

    if (currentStep === CartSteps.CONFIRMATION) {
      completeOrder().finally();
      return;
    }
  }

  const renderDynamicContent = () => {
    if (currentStep === CartSteps.INITIAL) {
      return (
        <Box minHeight={'100px'} borderRadius={'10px'} p={0}>
          {items?.map((item: CartItemType) => {
            return (
              <CartItemRow
                key={item.productId}
                item={item}
                updateCartItem={updateCartItem}
                deleteCartItem={deleteCartItem}
              />
            )
          })}
        </Box>
      )
    }

    if (currentStep === CartSteps.ADDRESS) {
      return <CartAddressForm onFormSubmit={handleAddressSubmit}/>;
    }

    if (currentStep === CartSteps.PAYMENT) {
      return <CartPaymentForm onFormSubmit={handlePaymentSubmit}/>;
    }

    if (currentStep === CartSteps.CONFIRMATION) {
      return <CheckoutConfirmation items={items || []} addressData={addressData} paymentData={paymentData}/>;
    }

    return null;
  }

  const getActionButtonText = () => {
    switch (currentStep) {
      case CartSteps.INITIAL:
        return 'Enter Shipping Address';
      case CartSteps.ADDRESS:
        return 'Proceed to Payment';
      case CartSteps.PAYMENT:
        return 'Review Order';
      case CartSteps.CONFIRMATION:
        return 'Place Order';
      default:
        return 'Continue';
    }
  }

  useEffect(() => {
    refreshCart().finally();
  }, []);

  if (isLoadingCart) {
    return (
      <Loader height={'70vh'}/>
    );
  }

  if (!items || items.length === 0) {
    return (
      <Box minHeight={'50vh'} my={10} display={'flex'} justifyContent={'center'} alignItems={'center'}>
        <Box className={'rounded w-4/5 py-20 shadow-md'}>
          <Box className={'text-2xl font-medium text-center'}>Your cart is empty</Box>
          <Box width={'100%'} display={'inline-flex'} justifyContent={'center'} alignItems={'center'}>
            <img src={cartImage} alt={'empty cart'} className={'w-[200px]'}/>
          </Box>
          <Box mt={2} width={'100%'} display={'inline-flex'} justifyContent={'center'} alignItems={'center'}>
            <Button variant={'text'} onClick={backToProductsList}>Continue shopping</Button>
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box minHeight={'70vh'}>
      <Box className={'bg-gray-200'} px={'50px'} py={'30px'}>
        <Box margin={'0 auto'} px={'50px'} maxWidth={'1500px'} className={'text-2xl font-medium'}>Shopping Cart</Box>
      </Box>

      <Box margin={'0 auto'} px={'50px'} maxWidth={'1500px'} py={'30px'} display={'grid'}
           gridTemplateColumns={'auto 400px'} gap={'30px'}>
        {/* LEFT SIDE  */}
        <Box>
          {renderDynamicContent()}

          <Box mt={8}>
            <Button variant={'text'} onClick={backToProductsList}>Continue shopping</Button>
          </Box>
        </Box>

        {/* RIGHT SIDE  */}
        <Box>
          <Box border={'1px solid #eeeeee'} borderRadius={'10px'}>
            <Box p={2} borderBottom={'1px solid #eeeeee'}>
              <Box mb={1} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
                <Box className={'text-sm'}>3 items</Box>
                <Box className={'text-blue-800 font-medium'}>{formatMoney(itemsTotal)}</Box>
              </Box>

              <Box mb={1} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
                <Box className={'text-sm'}>Shipping</Box>
                <Box className={'text-blue-800 font-medium'}>{formatMoney(shippingCost)}</Box>
              </Box>
            </Box>

            <Box p={2}>
              <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
                <Box className={'text-sm'}>Total</Box>
                <Box className={'text-blue-800 font-medium'}>{formatMoney(totalAmountDue)}</Box>
              </Box>
            </Box>

            <Box px={2} mb={2} display={'flex'} justifyContent={'center'} alignItems={'center'}>
              {isProcessing ? <Loader/> : (
                <Button onClick={handleCheckout} fullWidth sx={{height: '50px'}} variant={'contained'}>
                  {getActionButtonText()}
                </Button>
              )}
            </Box>
          </Box>
        </Box>

      </Box>
    </Box>
  )
}

export default withDefaultLayout(CartPage)