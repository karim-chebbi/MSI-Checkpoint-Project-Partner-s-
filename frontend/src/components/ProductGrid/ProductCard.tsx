import {useDispatch, useSelector} from 'react-redux';
import type {ProductType} from '../../types';
import {CartActions} from '../../store/cart_slice.ts';
import apiService from '../../services/ApiService.ts';
import {COLORS, PRODUCT_IMAGE_PLACEHOLDER} from "../../constants.ts";
import Box from "@mui/material/Box";
import Rating from '@mui/material/Rating';
import {useMemo, useState} from "react";
import type {RootState} from "../../store";
import {notifyError, notifySuccess} from "../../notify.ts";
import useCartData from "../../hooks/useCartData.ts";


interface ProductCardProps {
  product: ProductType;
}

const ProductCard = ({product}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const cartState = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const {isItemInCart, refreshCart} = useCartData();

  const ratingValue = useMemo((): number => { // TODO: replace with actual rating logic
    // get a random rating value between 1 and 5
    return product.averageRating || Number((Math.random() * 4 + 1))
  }, [])

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleAddToCart = async () => {
    try {
      dispatch(CartActions.setLoading(true));
      await apiService.addItemToCart({
        productId: product.id,
        quantity: 1
      });

      const inCart = isItemInCart(product.id);
      refreshCart().finally();
      notifySuccess(inCart ? 'Cart updated successfully' : 'Item added to cart successfully');
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Error adding item to cart';
      dispatch(CartActions.setError(errorMessage));
      notifyError('Error adding item to cart');
    } finally {
      dispatch(CartActions.setLoading(false));
    }
  };

  const discountedPrice = product.discountPercentage
    ? product.price * (1 - product.discountPercentage / 100)
    : product.price;

  return (
    <Box onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} position={'relative'}
         className="product-card hover:border hover:border-gray-200 p-2">
      <div className="product-image">
        <img src={PRODUCT_IMAGE_PLACEHOLDER} alt={product.name} loading={'lazy'}/>
      </div>
      <div className="product-info">
        <p className="brand">{product.brand}</p>
        <h3>{product.name}</h3>
        <Rating
          name="product-rating"
          value={ratingValue}
          precision={0.1}
          readOnly
          size="small"
        />
        <Box color={COLORS.info} className="price-container">
          <p className="price">${discountedPrice.toFixed(2)}</p>
        </Box>
      </div>

      <Box
        sx={{opacity: isHovered ? 100 : 0, cursor: 'pointer'}} disabled={!isHovered || cartState.loading}
        borderRadius={'5px'} py={'7px'}
        width={'100%'} bgcolor={COLORS.info} color={COLORS.white} component={'button'}
        onClick={handleAddToCart}
      >
        Add To Cart
      </Box>
    </Box>
  );
};

export default ProductCard;
