import {useEffect, useState} from "react";
import {
  Box,
  Button,
  Chip,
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
import Loader from "../../components/Loader";
import useUsers from "../../hooks/useUsers";
import {withAdminLayout} from "../../layouts/AdminLayout";
import {COLORS} from "../../constants";

const PAGE_SIZE = 10;
const ROLES = ["user", "admin"];

const AdminCustomersList = () => {
  const {customers, loadingCustomers, error, fetchCustomers} = useUsers();
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");
  const [role, setRole] = useState("");
  const [filteredUsers, setFilteredUsers] = useState(customers);

  const paginatedUsers = filteredUsers.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.ceil(filteredUsers.length / PAGE_SIZE);

  useEffect(() => {
    fetchCustomers().finally()
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    setFilteredUsers(customers);
  }, [customers]);

  return (
    <Box className="p-4">
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={600}>Users</Typography>
        <Button sx={{background: COLORS.primary}} variant="contained" color="primary" onClick={() => {
        }}>
          New User
        </Button>
      </Stack>
      <Stack direction="row" spacing={2} mb={2}>
        <TextField label="Search by name or email" value={filter} onChange={e => setFilter(e.target.value)}
                   size="small"/>
        <Select displayEmpty value={role} onChange={e => setRole(e.target.value)} size="small" style={{minWidth: 160}}>
          <MenuItem value="">All Roles</MenuItem>
          {ROLES.map((r) => (
            <MenuItem key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</MenuItem>
          ))}
        </Select>
      </Stack>
      {loadingCustomers ? (
        <Loader height="200px"/>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <TableContainer component={Paper} className="shadow">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Created</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedUsers.map((user) => (
                <TableRow key={user.id} hover className="cursor-pointer">
                  <TableCell className={'capitalize'}>{user.firstName} {user.lastName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Chip label={user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                          color={user.role === "admin" ? "primary" : "default"} size="small"/>
                  </TableCell>
                  <TableCell>
                    <span className={user.deletedAt ? "text-red-500 font-semibold" : "text-green-600 font-semibold"}>
                      {user.deletedAt ? "Inactive" : "Active"}
                    </span>
                  </TableCell>
                  <TableCell>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "-"}</TableCell>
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

export default withAdminLayout(AdminCustomersList);