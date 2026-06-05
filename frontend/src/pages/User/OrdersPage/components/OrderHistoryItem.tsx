import Box from "@mui/material/Box";
import {Button, Chip} from "@mui/material";
import {type FC} from "react";
import type {OrderType} from "../../../../types";
import {formatDateTime, formatMoney} from "../../../../utils.ts";

type OrderHistoryItemProps = {
  order: OrderType
}

const OrderHistoryItem: FC<OrderHistoryItemProps> = ({order}) => {
  const renderOrderStatus = (status: string) => {
    switch (status) {
      case 'pending':
        return <Chip label="Pending" color="warning" size={'small'} variant={'outlined'}/>;
      case 'processing':
        return <Chip label="Processing" color="info" size={'small'} variant={'outlined'}/>;
      case 'shipped':
        return <Chip label="Shipped" color="primary" size={'small'} variant={'outlined'}/>;
      case 'delivered':
        return <Chip label="Delivered" color="success" size={'small'} variant={'outlined'}/>;
      case 'cancelled':
        return <Chip label="Cancelled" color="error" size={'small'} variant={'outlined'}/>;
      default:
        return <Chip label="Unknown Status" color="default" size={'small'} variant={'outlined'}/>;
    }
  }

  return (
    <Box mb={2} border={'1px solid lightgray'} display={'flex'} justifyContent={'space-between'}
         alignItems={'flex-start'} p={2} borderRadius={'5px'}>
      <Box>
        <Box mb={1}>
          {renderOrderStatus(order.status)}
        </Box>
        <Box>
          <span>Order No: </span>
          <span className={'font-bold'}>{order._id}</span>
        </Box>
        <Box>
          <span>Number of items: </span>
          <span className={'font-bold'}>{order.items.length}</span>
        </Box>
        <Box>
          <span>Placed on: </span>
          <span className={'font-bold'}>{formatDateTime(order.createdAt)}</span>
        </Box>
        <Box mt={1}>
          <span>Total: </span>
          <span className={'font-bold'}>{formatMoney(order.totalAmount)}</span>
        </Box>
      </Box>

      <Button>SEE DETAILS</Button>
    </Box>
  )
}

export default OrderHistoryItem;