import * as React from 'react';
import {useCallback} from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Box from "@mui/material/Box";
import {useNavigate} from "react-router-dom";
import useAuth from "../hooks/useAuth";
import {capitalizeFirstLetter} from "../utils.ts";

export default function ProfileMenu() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const {isAuthenticated, user, logout, isAdmin} = useAuth();
  const navigate = useNavigate();
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const openRoute = (route: string) => {
    return () => {
      handleClose();
      navigate(route);
    }
  }

  const renderGreeting = useCallback(() => {
    return isAuthenticated ? `Hi, ${capitalizeFirstLetter(user?.firstName as string)}` : 'My Account';
  }, [isAuthenticated, user]);

  const renderMenuOptions = useCallback(() => {
    if (isAuthenticated) {
      const links = [
        <MenuItem sx={{width: '140px'}} onClick={openRoute('/admin')}>Dashboard</MenuItem>,
        <MenuItem sx={{width: '140px'}} onClick={openRoute('/profile')}>Profile</MenuItem>,
        <MenuItem onClick={openRoute('/orders')}>Orders</MenuItem>,
        <MenuItem onClick={logout}>Logout</MenuItem>
      ];

      return isAdmin ? links : links.slice(1);
    }

    return (
      [
        <MenuItem onClick={openRoute('/signup')}>Create Account</MenuItem>,
        <MenuItem onClick={openRoute('/login')}>Login</MenuItem>
      ]
    );
  }, [isAuthenticated, logout, navigate]);

  return (
    <Box>
      <Box component={'button'} onClick={handleClick} className={'cursor-pointer'} display={'inline-flex'}
           alignItems={'center'}>
        <Box fontSize={'26px'}>
          <i className="fa-solid fa-user"></i>
        </Box>
        <Box className={'pl-2'}>
          {renderGreeting()}
        </Box>
      </Box>

      <Menu
        id="profile-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': 'basic-button',
          },
        }}
      >
        {renderMenuOptions()}
      </Menu>
    </Box>
  );
}
