import React from "react";
import {BrowserRouter as Router, Navigate, Route, Routes} from 'react-router-dom';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

const HomePage = React.lazy(() => import('./pages/User/HomePage'));
const LoginPage = React.lazy(() => import('./pages/User/LoginPage'));
const SignupPage = React.lazy(() => import('./pages/User/SignupPage'));
const ProductListings = React.lazy(() => import('./pages/User/ProductListings'));
const MyAccount = React.lazy(() => import('./pages/User/MyAccount'));
const OrdersPage = React.lazy(() => import('./pages/User/OrdersPage'));
const CartPage = React.lazy(() => import('./pages/User/CartPage'));
const AdminHome = React.lazy(() => import('./pages/Admin/AdminHome'));
const AdminOrdersList = React.lazy(() => import('./pages/Admin/AdminOrdersList'));
const AdminProductList = React.lazy(() => import('./pages/Admin/AdminProductList'));
const AdminUsersList = React.lazy(() => import('./pages/Admin/AdminUsersList'));
const AddProductPage = React.lazy(() => import('./pages/Admin/AddProductPage'));
const AdminSettings = React.lazy(() => import('./pages/Admin/AdminSettings'));

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace/>}/>
        <Route path="/home" element={<HomePage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/signup" element={<SignupPage/>}/>
        <Route path="/products" element={<ProductListings/>}/>
        <Route path="/profile" element={<MyAccount/>}/>
        <Route path="/orders" element={<OrdersPage/>}/>
        <Route path="/cart" element={<CartPage/>}/>

        {/* Admin routes can be added here */}
        <Route path="/admin/dashboard" element={<AdminHome/>}/>
        <Route path="/admin/products" element={<AdminProductList/>}/>
        <Route path="/admin/orders" element={<AdminOrdersList/>}/>
        <Route path="/admin/users" element={<AdminUsersList/>}/>
        <Route path="/admin/products/add" element={<AddProductPage/>}/>
        <Route path="/admin/settings" element={<AdminSettings/>}/>

        {/* Redirect /admin to /admin/dashboard */}
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace/>}/>

        {/* Catch all route - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
    </Router>
  );
}

export default App;
