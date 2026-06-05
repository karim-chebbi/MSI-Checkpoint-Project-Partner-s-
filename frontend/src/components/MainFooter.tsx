import Box from "@mui/material/Box";
import styled from "styled-components";

const playStoreButtonImage = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTteZz8OGKqfM-OfIzxIUjo86A7iPw3WUaddg&s';
const appStoreButtonImage = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0wQijXeCs6w1Dr1J2EDfWynlOyZzCToeK_w&s';

const MainFooter = () => {
  return (
    <Box bgcolor={'#161D27'} className="text-white py-4">
      <Box maxWidth={'1500px'} px={'50px'} mx={'auto'}>
        <Box pt={'50px'} pb={'100px'} display={'flex'} justifyContent={'space-between'} alignItems={'flex-start'}>
          <Box width={'300px'}>
            <Box mb={2} fontSize={'20px'} fontWeight={600}>Our Information</Box>
            <Box borderTop={'2px solid blue'} width={'60px'} my={2}/>
            <Box>
              Welcome to our store, where we pride ourselves on providing exceptional products and
              unparalleled customer service. Our store is a haven for those who appreciate quality, style, and
              innovation.
            </Box>

            <Box mt={2} display={'flex'} gap={1} alignItems={'flex-start'}>
              <Box width={'120px'}>
                <AppImage alt={'google play link button'} src={playStoreButtonImage} width="100%"/>
              </Box>
              <Box width={'120px'}>
                <AppImage alt={'app store link button'} src={appStoreButtonImage} width="100%"/>
              </Box>
            </Box>
          </Box>

          <Box>
            <Box mb={2} fontSize={'20px'} fontWeight={600}>Products</Box>
            <Box borderTop={'2px solid blue'} width={'60px'} my={2}/>
            <Box className={'opacity-70'} display={'flex'} flexDirection={'column'} gap={1.5}>
              <Box>Prices Drop</Box>
              <Box>New Products</Box>
              <Box>Best Sellers</Box>
              <Box>Contact Us</Box>
              <Box>Sitemap</Box>
              <Box>Accessories</Box>
            </Box>
          </Box>

          <Box>
            <Box mb={2} fontSize={'20px'} fontWeight={600}>Our Company</Box>
            <Box borderTop={'2px solid blue'} width={'60px'} my={2}/>
            <Box className={'opacity-70'} display={'flex'} flexDirection={'column'} gap={1.5}>
              <Box>Delivery</Box>
              <Box>Legal Notice</Box>
              <Box>Terms And Conditions Of Use</Box>
              <Box>About Us</Box>
              <Box>Secure Payment</Box>
              <Box>Stores</Box>
            </Box>
          </Box>

          <Box>
            <Box mb={2} fontSize={'20px'} fontWeight={600}>Your Account</Box>
            <Box borderTop={'2px solid blue'} width={'60px'} my={2}/>
            <Box className={'opacity-70'} display={'flex'} flexDirection={'column'} gap={1.5}>
              <Box>Order Tracking</Box>
              <Box>Sign In</Box>
              <Box>Create Account</Box>
            </Box>
          </Box>

          <Box>
            <Box mb={2} fontSize={'20px'} fontWeight={600}>Contact Us</Box>
            <Box borderTop={'2px solid blue'} width={'60px'} my={2}/>
            <Box display={'flex'} flexDirection={'column'} gap={1.5}>
              {/* Location */}
              <Box className={'opacity-70'} display={'flex'} gap={1.5} alignItems={'flex-start'}>
                <Box pt={0.2}>
                  <i className="fa-solid fa-location-dot"></i>
                </Box>
                <Box display={'flex'} gap={0.7} alignItems={'flex-start'} flexDirection={'column'}>
                  <Box>Demo Store</Box>
                  <Box>123 Main St, Anytown, USA</Box>
                  <Box>France</Box>
                </Box>
              </Box>

              {/* Email */}
              <Box className={'opacity-70'} display={'flex'} gap={1.5}>
                <Box pt={0.2}>
                  <i className="fa-regular fa-envelope"></i>
                </Box>
                <Box>demo@example.com</Box>
              </Box>

              {/* Phone Number */}
              <Box className={'opacity-70'} display={'flex'} gap={1.5}>
                <Box pt={0.2}>
                  <i className="fa-solid fa-phone"></i>
                </Box>
                <Box>(+91) 9876-543-210</Box>
              </Box>

              {/* Fax */}
              <Box className={'opacity-70'} display={'flex'} gap={1.5}>
                <Box pt={0.2}>
                  <i className="fa-solid fa-fax"></i>
                </Box>
                <Box>5667788</Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box borderTop={'1px solid dimgray'} py={3} className="mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} Electech. All rights reserved.</p>
      </Box>
    </Box>
  )
}

export default MainFooter;

const AppImage = styled.img`
    width: 120px;
    height: 40px;
    border-radius: 8px;
`