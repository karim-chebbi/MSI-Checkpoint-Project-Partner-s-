import {Box} from "@mui/material";
import {withDefaultLayout} from "../../../layouts/DefaultLayout.tsx";
import OrderHistoryItem from "./components/OrderHistoryItem.tsx";
import {useEffect, useState} from "react";
import type {OrderType} from "../../../types";
import ApiService from "../../../services/ApiService.ts";
import {notifyError} from "../../../notify.ts";
import Loader from "../../../components/Loader.tsx";

const OrdersPage = () => {
  const [orders, setOrders] = useState<OrderType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchOrders = async () => {
    try {
      // Simulate fetching orders from an API
      setLoading(true);
      const response = await ApiService.getOrders();
      if (Array.isArray(response.data)) {
        setOrders(response.data);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      notifyError("Failed to fetch orders. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchOrders().finally();
  }, []);

  if (loading) {
    return <Loader height={'60vh'}/>;
  }

  return (
    <Box minHeight={'50vh'} className={'bg-gray-100'} py={'80px'}>
      <Box maxWidth={'800px'} margin={'0 auto'} bgcolor={'white'} borderRadius={'10px'}>
        <Box borderBottom={'1px solid lightgray'} p={4} className={'text-xl font-medium'}>My Orders</Box>
        {orders.length === 0 ? (
          <Box p={4} textAlign={'center'}>
            <p className={'text-gray-600'}>You have no orders yet.</p>
          </Box>
        ) : (
          <Box p={4}>
            {orders.map((order) => (
              <OrderHistoryItem key={order._id} order={order}/>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  )
}

export default withDefaultLayout(OrdersPage);