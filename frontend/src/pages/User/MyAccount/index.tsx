import {Box, Button} from "@mui/material";
import {withDefaultLayout} from "../../../layouts/DefaultLayout.tsx";

const MyAccountPage = () => {
  return (
    <Box minHeight={'50vh'} className={'bg-gray-100'} py={'80px'}>
      <Box maxWidth={'800px'} margin={'0 auto'} px={'50px'} py={'50px'} bgcolor={'white'} borderRadius={'10px'}>
        <Box border={'1px solid lightgray'} borderRadius={'5px'}>
          <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} p={2}
               borderBottom={'1px solid lightgray'} fontWeight={500}>
            <Box>ACCOUNT DETAILS</Box>
            <Button>EDIT</Button>
          </Box>
          <Box p={2}>
            <Box className={'py-2'}>
              <Box fontWeight={600}>Name:</Box>
              <Box>Ken Thompson</Box>
            </Box>
            <Box className={'py-2'}>
              <Box fontWeight={600}>Email:</Box>
              <Box> jamestaremi@gmail.com </Box>
            </Box>
            <Box className={'py-2'}>
              <Box fontWeight={600}>Phone:</Box>
              <Box> +234 908 999 00 </Box>
            </Box>
          </Box>
        </Box>

        <Box mt={3} border={'1px solid lightgray'} borderRadius={'5px'}>
          <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} p={2}
               borderBottom={'1px solid lightgray'} fontWeight={500}>
            <Box>ADDRESS BOOK</Box>
            <Button>EDIT</Button>
          </Box>
          <Box p={2}>
            <Box className={'py-2'}>
              <Box fontWeight={600}>Your default shipping address:</Box>
              <Box mt={1}>
                <Box>Ken Jeremy, 123 Main St, Lekki, Lagos</Box>
                <Box>100222</Box>
                <Box>Nigeria</Box>
              </Box>
            </Box>
          </Box>
        </Box>


      </Box>
    </Box>
  )
}

export default withDefaultLayout(MyAccountPage);