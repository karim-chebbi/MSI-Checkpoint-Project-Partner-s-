import Checkbox from '@mui/material/Checkbox';
import Box from '@mui/material/Box';
import {type FC} from "react";
import {COLORS} from "../../../constants.ts";

type FilterCheckboxProps = {
  label?: string;
  checked?: boolean;
  onChange?: (value: boolean) => void;
}

const FilterCheckbox: FC<FilterCheckboxProps> = ({label, checked, onChange}) => {

  const handleToggle = () => {
    if (onChange) {
      onChange(!checked);
    }
  }

  return (
    <Box mb={1} className={'cursor-pointer'} onClick={handleToggle} display={'flex'} gap={'5px'} alignItems={'center'}>
      <Checkbox
        sx={{
          padding: 0,
          color: 'lightgrey',
          '&.Mui-checked': {
            color: COLORS.info,
          },
        }}
        checked={checked}
      />
      <Box className={'opacity-70'}>{label}</Box>
    </Box>
  )
}

export default FilterCheckbox;