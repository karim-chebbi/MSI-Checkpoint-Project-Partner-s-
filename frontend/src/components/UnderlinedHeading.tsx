import type {FC, PropsWithChildren} from "react";
import Box from "@mui/material/Box";

interface Props extends PropsWithChildren {
  label: string;
}

const UnderlinedHeading: FC<Props> = ({label, children}) => {
  return (
    <Box borderBottom={`1px solid #dddddd`} mb={3}
         className="text-2xl font-medium text-center mb-4 flex items-center justify-between">
      <Box className="border-b-2 border-blue-500 pb-2">
        {label}
      </Box>
      {children && <Box>{children}</Box>}
    </Box>
  );
}

export default UnderlinedHeading;