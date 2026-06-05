import * as React from 'react';
import {useCallback, useState} from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Box from "@mui/material/Box";
import {useNavigate} from "react-router-dom";
import useAuth from "../hooks/useAuth";
import {Avatar} from "@mui/material";

export default function AdminProfileMenu() {
  const {isAuthenticated, user, logout} = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // @ts-ignore
  const openRoute = (route: string) => {
    return () => {
      handleClose();
      navigate(route);
    }
  }

  const renderMenuOptions = useCallback(() => {
    return (
      [
        <MenuItem sx={{width: '140px'}}>Profile</MenuItem>,
        <MenuItem sx={{width: '140px'}}>Settings</MenuItem>,
        <MenuItem onClick={logout}>Logout</MenuItem>
      ]
    )
  }, [isAuthenticated, logout, navigate]);

  return (
    <Box>
      <Box component={'button'} onClick={handleClick} className={'cursor-pointer'} display={'inline-flex'}>
        <Box>
          <Avatar/>
        </Box>

        <Box minWidth={'120px'} ml={2} textAlign={'left'}>
          <Box textTransform={'uppercase'} fontSize={'14px'}
               fontWeight={'bold'}>{user?.firstName} {user?.lastName} </Box>
          <Box textTransform={'capitalize'} fontSize={'14px'} fontWeight={'light'}
               sx={{opacity: '0.5'}}>{user?.role}</Box>
        </Box>
      </Box>

      <Menu
        id="admin-profile-menu"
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
