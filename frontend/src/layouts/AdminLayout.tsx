import {Box, Button} from "@mui/material";
import React, {type FC, type PropsWithChildren, useEffect, useMemo} from "react";
import {useNavigate} from "react-router-dom";
import HomeIcon from '@mui/icons-material/Home';
import InventoryIcon from '@mui/icons-material/Inventory';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import GroupIcon from '@mui/icons-material/Group';
import SettingsIcon from '@mui/icons-material/Settings';

import {COLORS} from "../constants";
import AdminTopBar from "../components/AdminTopBar";
import useAuth from "../hooks/useAuth.ts";
import Loader from "../components/Loader.tsx";

type LinkType = {
  name: string;
  path: string;
  icon: React.ReactNode;
}

const links: LinkType[] = [
  {
    name: 'Dashboard',
    path: '/admin/dashboard',
    icon: <HomeIcon/>
  },
  {
    name: 'Products',
    path: '/admin/products',
    icon: <InventoryIcon/>
  },
  {
    name: 'Orders',
    path: '/admin/orders',
    icon: <ShoppingBagIcon/>
  },
  {
    name: 'Customers',
    path: '/admin/users',
    icon: <GroupIcon/>
  },
  {
    name: 'Settings',
    path: '/admin/settings',
    icon: <SettingsIcon/>
  }
];

type AdminLayoutProps = PropsWithChildren & {
  title?: string;
}

const AdminDashboardLink = ({name, path, icon}: LinkType) => {
  const navigate = useNavigate();

  const isActive = useMemo(() => {
    return path === '/admin/dashboard' ? window.location.pathname === path : window.location.pathname.startsWith(path);
  }, []);

  const handleClick = () => {
    navigate(path);
  }

  return (
    <Box
      className={'cursor-pointer'} onClick={handleClick} borderRadius={2} p={2} mb={2}
      display={'flex'} alignItems={'center'} gap={2} fontSize={'13px'} fontWeight={500}
      bgcolor={isActive ? COLORS.primaryLighter : 'none'}
    >
      <Box>{icon}</Box>
      <Box>{name}</Box>
    </Box>
  )
}

const AdminLayout: FC<AdminLayoutProps> = ({children}) => {
  const {isAdmin, initAuth, isAuthenticating} = useAuth();
  const navigate = useNavigate();
  const sidebarWidth = '250px';

  const renderLinks = () => {
    return links.map(link => (
      <AdminDashboardLink key={link.name} name={link.name} path={link.path} icon={link.icon}/>
    ));
  }

  const openShopPage = () => {
    navigate('/');
  }

  useEffect(() => {
    initAuth();
  }, []);

  if (isAuthenticating) {
    return (
      <Box>
        <Loader height={'70vh'}/>
      </Box>
    );
  }

  if (!isAdmin) {
    return (
      <Box p={2} textAlign={'center'}>
        <Box fontSize={'24px'} fontWeight={'bold'} mb={2}>
          Access Denied
        </Box>
        <Box>
          You do not have permission to access this page.
        </Box>
        <Button onClick={openShopPage}>Go Back</Button>
      </Box>
    );
  }

  return (
    <Box position={'relative'}>
      {/* Sidebar */}
      <Box position={'fixed'} top={0} left={0} height={'100vh'} width={sidebarWidth} bgcolor={COLORS.primary}
           px={'20px'} color={COLORS.white} display={'flex'} flexDirection={'column'} justifyContent={'space-between'}>
        <Box>
          <Box fontSize={'20px'} fontWeight={'bold'} mt={2} mb={4}>
            electech - Admin
          </Box>
          <Box>
            {renderLinks()}
          </Box>
        </Box>

        <Box pb={'50px'}>
          <Button onClick={openShopPage} sx={{color: 'white'}}>Back To Shop</Button>
        </Box>
      </Box>

      {/* Content Area - Right */}
      <Box marginLeft={sidebarWidth} minHeight={'100vh'}>
        <AdminTopBar/>
        <Box p={2}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}

export function withAdminLayout<T extends React.JSX.IntrinsicAttributes = Record<string, any>>(Component: React.ComponentType, title = '') {
  return (props: T) => {
    return (
      <AdminLayout title={title}>
        <Component {...props} />
      </AdminLayout>
    );
  };
}

export default AdminLayout;