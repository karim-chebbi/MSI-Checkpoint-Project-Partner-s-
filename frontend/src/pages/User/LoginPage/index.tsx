import * as React from 'react';
import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {Link, useNavigate} from 'react-router-dom';
import {AuthActions} from '../../../store/auth_slice.ts';
import apiService from '../../../services/ApiService.ts';
import type {LoginDto} from '../../../types';
import './styles.css';
import {withAuthLayout} from "../../../layouts/AuthLayout.tsx";
import Box from "@mui/material/Box";

const {loginStart, loginSuccess, loginFailure} = AuthActions;

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginDto>({
    email: '',
    password: '',
  });
  const [error, setError] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(''); // Clear error on input change
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Email and password are required');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setError('');
    dispatch(loginStart());

    try {
      const response = await apiService.login(formData);

      if (response?.data?.user) {
        dispatch(loginSuccess({
          user: response.data.user,
          token: response.data.token || ''
        }));

        const isAdmin = response.data.user.role === 'admin';
        navigate(isAdmin ? '/admin/dashboard' : '/');
      } else {
        dispatch(loginFailure(response.error || 'Login failed'));
        setError(response.error || 'Login failed');
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'An error occurred during login';
      dispatch(loginFailure(errorMessage));
      setError(errorMessage);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className={'text-3xl text-center font-medium'}>Welcome Back</div>
        <div className={'text-base text-center mb-4 opacity-50'}>Please Login to continue to your account.</div>
        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>
          <button type="submit" className="login-button bg-gray-800">
            Login
          </button>
        </form>

        <Box className={'flex gap-1 justify-center mt-4'}>
          <Box component={'span'}>Don't Have an account?</Box>
          <Box component={'span'}>
            <Link to="/signup" className="text-blue-500 hover:underline">
              Register here
            </Link>
          </Box>
        </Box>
      </div>
    </div>
  );
};

export default withAuthLayout(LoginPage);
