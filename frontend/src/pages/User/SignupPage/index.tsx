import * as React from 'react';
import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {Link, useNavigate} from 'react-router-dom';
import {AuthActions} from '../../../store/auth_slice.ts';
import apiService from '../../../services/ApiService.ts';
import type {CreateUserDto} from '../../../types';
import {withAuthLayout} from "../../../layouts/AuthLayout.tsx";
import './styles.css';
import Box from "@mui/material/Box";

const {loginSuccess} = AuthActions;

const SignupPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CreateUserDto & { confirmPassword: string }>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      // Remove confirmPassword before sending to API
      const {confirmPassword, ...registrationData} = formData;
      const response = await apiService.register(registrationData);

      if (response.data) {
        // After successful registration, log the user in
        const loginResponse = await apiService.login({
          email: formData.email,
          password: formData.password
        });

        if (loginResponse.data) {
          dispatch(loginSuccess({
            user: loginResponse.data.user,
            token: loginResponse.data.token || ''
          }));
          navigate('/');
        }
      } else {
        setError(response.error || 'Registration failed');
      }
    } catch (error: any) {
      setError(error.response?.data?.error || 'An error occurred during registration');
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className={'text-3xl text-center font-medium'}>Welcome to Electech</div>
        <div className={'text-base text-center mb-4 opacity-50'}>Create an account to get started.</div>
        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              required
            />
          </div>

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
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              required
              minLength={6}
            />
          </div>

          <button type="submit" className="signup-button bg-gray-800">
            Sign Up
          </button>
        </form>

        <Box className={'flex gap-1 justify-center mt-4'}>
          <Box component={'span'}>Have an account?</Box>
          <Box component={'span'}>
            <Link to="/login" className="text-blue-500 hover:underline">
              Login here
            </Link>
          </Box>
        </Box>
      </div>
    </div>
  );
};

export default withAuthLayout(SignupPage);
