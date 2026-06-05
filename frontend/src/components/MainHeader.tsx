import {type FC, useEffect} from "react";
import styled from "styled-components";
import Box from "@mui/material/Box";
import {COLORS} from "../constants.ts";
import MainSearch from "./MainSearch.tsx";
import {useNavigate} from "react-router-dom";
import ProfileMenu from "./ProfileMenu";
import useCartData from "../hooks/useCartData.ts";
import {formatMoney} from "../utils.ts";

type Props = {
  showOnlyLogo?: boolean;
}

const MainHeader: FC<Props> = ({showOnlyLogo}) => {
  const navigate = useNavigate();
  const {totalAmount, refreshCart} = useCartData();

  const handleLogoClick = () => {
    navigate('/');
  }

  useEffect(() => {
    refreshCart().finally();
  }, []);

  if (showOnlyLogo) {
    return (
      <Wrapper py={2} px={'20px'}>
        <Box maxWidth={'1500px'} fontSize={'40px'} fontWeight={800} letterSpacing={'2px'} textAlign={'left'}>
          <Box onClick={handleLogoClick}>
            electech
          </Box>
        </Box>
      </Wrapper>
    );
  }

  return (
    <Wrapper py={2}>
      <Box fontSize={'14px'} py={'10px'} px={'50px'} maxWidth={'1500px'} margin={'0 auto'} display={'flex'}
           justifyContent={'space-between'} component={'div'}>
        <Box>Tell a friends about Electech Electronics & get 30% off your next order.</Box>
        <Box display={'inline-flex'} gap={3}>
          <Box className={'opacity-50 hover:opacity-100 cursor-pointer'}>
            <i className="fa-regular fa-envelope"></i>
            <span className={'pl-2'}>demo@example.com </span>
          </Box>

          <span className={'opacity-50'}>|</span>

          <Box className={'opacity-50 hover:opacity-100 cursor-pointer'}>
            <i className="fa-solid fa-phone"></i>
            <span className={'pl-2'}>+1 (123) 456-7890</span>
          </Box>

          <span className={'opacity-50'}>|</span>

          <Box className={'opacity-50 hover:opacity-100 cursor-pointer'}>
            <i className="fa-solid fa-location-dot"></i>
            <span className={'pl-2'}>123 Main St, Anytown, USA</span>
          </Box>
        </Box>
      </Box>

      <div className={'withBorder'}/>

      <Box
        fontSize={'13px'} py={'10px'} px={'50px'} maxWidth={'1500px'}
        margin={'0 auto'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}
      >
        <Box onClick={handleLogoClick} fontSize={'40px'} fontWeight={800} letterSpacing={'2px'}>electech</Box>

        <MainSearch/>

        <Box display={'inline-flex'} gap={2} fontSize={'16px'}>
          <ProfileMenu/>

          <Box className={'cursor-pointer'} onClick={() => navigate('/cart')} borderLeft={'1px solid #353535'} pl={3}
               display={'inline-flex'} alignItems={'center'}>
            <Box fontSize={'26px'}>
              <i className="fa-solid fa-cart-shopping"></i>
            </Box>
            <Box pl={1}>
              <Box className={'pl-1'}>My Cart</Box>
              <Box>
                <Box component={'span'} className={'pl-1'}>{formatMoney(totalAmount)}</Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Wrapper>
  )
}

export default MainHeader;

const Wrapper = styled(Box)`
    background: ${COLORS.primary};
    color: ${COLORS.white};
`