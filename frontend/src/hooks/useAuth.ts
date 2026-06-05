import {useDispatch, useSelector} from "react-redux";
import type {RootState} from "../store";
import {AuthActions} from "../store/auth_slice.ts";
import {useNavigate} from "react-router-dom";

const useAuth = () => {
  const {isAuthenticated, user, loading: isAuthenticating} = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const initAuth = () => {
    if (!isAuthenticated) {
      dispatch(AuthActions.initAuth());
    }
  }

  const logout = () => {
    dispatch(AuthActions.logout());
    navigate('/login'); // Redirect to login page
  }

  const verifyToken = () => {
    // This function can be used to verify the token with the backend if needed.
    // For now, we assume the token is valid if it exists in localStorage
    const token = localStorage.getItem('token');
    return !!token;
  }

  return {
    isAuthenticated,
    user,
    isAuthenticating,
    isAdmin: user?.role === 'admin',
    logout,
    verifyToken,
    initAuth,
  };
}

export default useAuth;