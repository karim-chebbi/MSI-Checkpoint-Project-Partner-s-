import {Box} from "@mui/material";
import {withAdminLayout} from "../../layouts/AdminLayout"
import type {ReactElement} from "react";
import {COLORS} from "../../constants.ts";

const AdminHome = () => {
  const renderCard = (title: string, value: string | number): ReactElement => {
    return (
      <Box bgcolor={COLORS.white} border={'1px solid #e5e5e5'} py={'50px'} px={4} borderRadius={5} key={title}
           minHeight={'200px'}>
        <h2 className="text-xl font-semibold mb-2">{title}</h2>
        <Box height={'20px'}/>
        <p className="text-4xl font-bold text-blue-600">{value}</p>
      </Box>
    )
  }

  return (
    <Box maxWidth={'1800px'} margin={'30px auto'}>
      <Box display={'grid'} flexWrap={'wrap'} gap={4} gridTemplateColumns={'repeat(4, 1fr)'}>
        {renderCard('Total Users', 1000)}
        {renderCard('Total Products', 500)}
        {renderCard('Total Orders', 300)}
        {renderCard('Total Revenue', '$50,000')}
      </Box>

      <Box border={'1px solid #e5e5e5'} mt={8} borderRadius={5} p={4}>
        <Box>
          Recent Orders
        </Box>
        <Box>
          {/* This is where you can render a list of recent orders */}
          <Box py={10} px={4} textAlign={'center'}>
            <p>No recent orders yet.</p>
          </Box>
        </Box>
      </Box>

      <Box border={'1px solid #e5e5e5'} mt={8} borderRadius={5} p={4}>
        <Box>
          Recent Users
        </Box>
        <Box>
          {/* This is where you can render a list of recent orders */}
          <Box py={10} px={4} textAlign={'center'}>
            <p>No recent users yet.</p>
          </Box>
        </Box>
      </Box>

      <Box border={'1px solid #e5e5e5'} mt={8} borderRadius={5} p={4}>
        <Box>
          Recent Products
        </Box>
        <Box>
          {/* This is where you can render a list of recent orders */}
          <Box py={10} px={4} textAlign={'center'}>
            <p>No recent products yet.</p>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default withAdminLayout(AdminHome);