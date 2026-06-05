import {useEffect, useState} from "react";
import {
  Avatar,
  Box,
  Button,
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
import {useNavigate} from "react-router-dom";
import Loader from "../../components/Loader";
import useProducts from "../../hooks/useProducts";
import type {ProductType} from "../../types";
import {withAdminLayout} from "../../layouts/AdminLayout.tsx";
import {formatMoney} from "../../utils.ts";
import {COLORS} from "../../constants.ts";

const PAGE_SIZE = 10;

const PRODUCT_CATEGORIES = [
  'ELECTRONICS',
  'PHOTOGRAPHY',
  'GAMING',
  'FITNESS',
  'HOME_APPLIANCES',
  'CLOTHING',
  'BEAUTY',
  'BOOKS',
  'SPORTS',
  'TOYS',
] as const;

const AdminProductList = () => {
  const navigate = useNavigate();
  const {fetchProducts, loadingProducts, products} = useProducts();
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");
  const [category, setCategory] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<ProductType[]>([]);

  useEffect(() => {
    fetchProducts().finally();
  }, []);

  useEffect(() => {
    let filtered = products;
    if (filter) {
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(filter.toLowerCase()));
    }
    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }
    setFilteredProducts(filtered);
  }, [products, filter, category]);

  const paginatedProducts = filteredProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);

  return (
    <Box className="p-4">
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={600}>Products</Typography>
        <Button
          sx={{background: COLORS.primary}}
          variant="contained"
          color="primary"
          onClick={() => navigate("/admin/products/add")}
        >
          New Product
        </Button>
      </Stack>
      <Stack direction="row" spacing={2} mb={2}>
        <TextField label="Search by name" value={filter} onChange={e => setFilter(e.target.value)} size="small"/>
        <Select displayEmpty value={category} onChange={e => setCategory(e.target.value)} size="small"
                style={{minWidth: 160}}>
          <MenuItem value="">All Categories</MenuItem>
          {PRODUCT_CATEGORIES.map((cat) => (
            <MenuItem key={cat} value={cat}>{cat.replace("_", " ")}</MenuItem>
          ))}
        </Select>
      </Stack>
      {loadingProducts ? (
        <Loader height="200px"/>
      ) : (
        <TableContainer component={Paper} className="shadow">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Images</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Order Count</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedProducts.map((product) => (
                <TableRow key={product.id} hover className="cursor-pointer"
                          onClick={() => navigate(`/admin/products/${product.id}`)}>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>
                    <span className={product.isActive ? "text-green-600 font-semibold" : "text-red-500 font-semibold"}>
                      {product.isActive ? "Active" : "Inactive"}
                    </span>
                  </TableCell>
                  <TableCell>{product.category.replace("_", " ")}</TableCell>
                  <TableCell sx={{width: '250px'}}>
                    <Box display={'flex'} gap={1}>
                      {product.images?.length ? product.images?.slice(0, 3).map((img, idx) => (
                        <Avatar key={idx} variant="rounded" src={img} sx={{width: 48, height: 32}}/>
                      )) : <Avatar variant="rounded" sx={{width: 48, height: 32}}>N/A</Avatar>}
                    </Box>
                  </TableCell>
                  <TableCell>{formatMoney(product.price)}</TableCell>
                  <TableCell>{product.ordersCount?.toLocaleString() ?? "-"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <Stack alignItems="center" mt={3}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(_, value) => setPage(value)}
          color="primary"
        />
      </Stack>
    </Box>
  );
}

export default withAdminLayout(AdminProductList);