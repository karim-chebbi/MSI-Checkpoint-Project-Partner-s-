import {useEffect, useState} from "react";
import {
  Box,
  Chip,
  IconButton,
  MenuItem,
  Pagination,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from "@mui/material";
import {ArrowForwardRounded} from "@mui/icons-material";
import Loader from "../../components/Loader.tsx";
import type {OrderType} from "../../types";
import {withAdminLayout} from "../../layouts/AdminLayout.tsx";
import {formatDate, formatMoney, formatTime, getShortId} from "../../utils.ts";
import ApiService from "../../services/ApiService.ts";

const PAGE_SIZE = 10;

const ORDER_STATUSES = [
  'pending',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
] as const;

const AdminOrdersList = () => {
  const [orders, setOrders] = useState<OrderType[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");
  const [status, setStatus] = useState("");
  const [filteredOrders, setFilteredOrders] = useState<OrderType[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await ApiService.getAllOrders();
        setOrders(res.data || []);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders().finally();
  }, []);

  useEffect(() => {
    let filtered = orders;
    if (filter) {
      filtered = filtered.filter((o) => o._id.toLowerCase().includes(filter.toLowerCase()));
    }
    if (status) {
      filtered = filtered.filter((o) => o.status === status);
    }
    setFilteredOrders(filtered);
  }, [orders, filter, status]);

  const paginatedOrders = filteredOrders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.ceil(filteredOrders.length / PAGE_SIZE);

  return (
    <Box className="p-4">
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={600}>Orders</Typography>
      </Stack>
      <Stack direction="row" spacing={2} mb={2}>
        <TextField label="Search by Order ID" value={filter} onChange={e => setFilter(e.target.value)} size="small"/>
        <Select displayEmpty value={status} onChange={e => setStatus(e.target.value)} size="small"
                style={{minWidth: 160}}>
          <MenuItem value="">All Statuses</MenuItem>
          {ORDER_STATUSES.map((cat) => (
            <MenuItem key={cat} value={cat}>{cat}</MenuItem>
          ))}
        </Select>
      </Stack>
      {loading ? (
        <Loader height="200px"/>
      ) : (
        <TableContainer component={Paper} className="shadow">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Order ID</TableCell>
                <TableCell>Customer Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Total</TableCell>
                <TableCell>Status</TableCell>
                <TableCell/> {/* Empty cell for actions if needed */}
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedOrders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell>{getShortId(order._id)}</TableCell>
                  <TableCell>{order.user.firstName} {order.user.lastName}</TableCell>
                  <TableCell>{order.user.email}</TableCell>
                  <TableCell>{order.user?.phone || '--'}</TableCell>
                  <TableCell>{formatDate(order.createdAt)} - {formatTime(order.createdAt)} </TableCell>
                  <TableCell>{formatMoney(order.totalAmount)}</TableCell>
                  <TableCell>
                    <Chip label={order.status} size="small"/>
                  </TableCell>
                  <TableCell>
                    <IconButton>
                      <ArrowForwardRounded/>
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Stack spacing={2} sx={{p: 2}} alignItems="center">
            <Pagination count={totalPages} page={page} onChange={(_, p) => setPage(p)}/>
          </Stack>
        </TableContainer>
      )}
    </Box>
  );
}

export default withAdminLayout(AdminOrdersList);