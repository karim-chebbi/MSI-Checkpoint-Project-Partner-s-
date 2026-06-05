import {Box} from "@mui/material";
import AdminProfileMenu from "./AdminProfileMenu.tsx";

const AdminTopBar = () => {
  return (
    <Box position={'sticky'} top={0} borderBottom={'1px solid lightgray'} zIndex={5}>
      <Box display="flex" justifyContent="space-between" alignItems="center" p={2} bgcolor="#f5f5f5">
        <Box>
          {/* Placeholder for search bar */}
          <input type="text" placeholder="Search..." style={{
            padding: '8px',
            borderRadius: '4px',
            border: '1px solid #ccc',
            width: '500px',
            outline: 'none'
          }}/>
        </Box>

        <AdminProfileMenu/>
      </Box>
    </Box>
  )
}

export default AdminTopBar;