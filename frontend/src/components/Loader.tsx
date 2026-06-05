import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import {type PropsWithChildren} from 'react';
import {useTheme} from '@mui/material/styles';

type LoaderProps = PropsWithChildren & {
  size?: number;
  height?: string;
  width?: string;
}

export default function Loader({children, size = 30, height = '100px', width = '100%'}: LoaderProps) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height,
        width,
      }}
    >
      <CircularProgress
        size={size}
        sx={{
          color: theme.palette.primary.main,
        }}
      />
      {children}
    </Box>
  );
}