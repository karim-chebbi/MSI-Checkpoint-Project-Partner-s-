import Box from "@mui/material/Box";
import {formatMoney} from "../../../../utils.ts";
import type {CartItemType} from "../../../../types";
import type {FC} from "react";
import {PRODUCT_IMAGE_PLACEHOLDER} from "../../../../constants.ts";
import ImageWithFallback from "../../../../components/Image.tsx";

type Props = {
  item: CartItemType,
  updateCartItem?: (productId: string, quantity: number) => Promise<void>,
  deleteCartItem?: (productId: string) => Promise<void>,
}

const CartItemRow: FC<Props> = ({item, updateCartItem, deleteCartItem}) => {
  const itemImage = item.images ? item.images[0] : '';
  const totalPrice = item.price * item.quantity;

  const handleUpdateQuantity = (type: 'inc' | 'decr') => {
    if (!updateCartItem) return;

    const newQuantity = type === 'inc' ? item.quantity + 1 : Math.max(0, item.quantity - 1);
    updateCartItem(item.productId, newQuantity).finally();
  };

  const handleDeleteItem = () => {
    if (!deleteCartItem) return;
    deleteCartItem(item.productId).finally()
  };

  return (
    <Box display={'flex'} gap={'20px'} p={5} mb={1} border={'1px solid #eee'} borderRadius={'10px'}>
      <Box
        width={'70px'} height={'70px'} display={'inline-flex'} justifyContent={'center'}
        alignItems={'center'} border={'1px solid #eeeeee'} borderRadius={'10px'}
      >
        <ImageWithFallback
          src={itemImage}
          fallbacksrc={PRODUCT_IMAGE_PLACEHOLDER}
          alt={item.name}
          style={{width: '60px', height: '60px', objectFit: 'cover', borderRadius: '5px'}}
        />
      </Box>
      <Box display={'inline-block'} width={'320px'}>
        <Box textTransform={'capitalize'}>{item.name}</Box>
        <Box mt={1} className={'text-blue-800 font-medium'}>{formatMoney(item.price)}</Box>
      </Box>
      <Box minWidth={'100px'} pl={'30px'}>
        <Box border={'1px solid #eee'} className={'flex justify-start items-center'}>
          <Box py={1} px={2}>{item.quantity}</Box>
          <Box borderLeft={'1px solid #eee'} fontSize={'12px'} color={'grey'}>
            <Box onClick={() => handleUpdateQuantity('inc')} className={'cursor-pointer'} display={'block'}
                 component={'button'} px={1} py={0.5} borderBottom={'1px solid #eee'}>
              <i className="fa-solid fa-arrow-up"></i>
            </Box>
            <Box onClick={() => handleUpdateQuantity('decr')} className={'cursor-pointer'} display={'block'}
                 component={'button'} px={1} py={0.5}>
              <i className="fa-solid fa-arrow-down"></i>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box pl={'50px'} width={'300px'} className={'text-blue-800 font-medium'}>{formatMoney(totalPrice)}</Box>
      <Box>
        <button onClick={handleDeleteItem} className={'cursor-pointer opacity-10 hover:opacity-100'}>
          <i className="fa-solid fa-trash"></i>
        </button>
      </Box>
    </Box>
  );
}

export default CartItemRow;