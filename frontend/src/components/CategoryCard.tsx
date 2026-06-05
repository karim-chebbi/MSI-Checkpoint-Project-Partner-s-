import Box from "@mui/material/Box";
import {useState} from "react";
import {COLORS} from "../constants.ts";

type Props = {
  item: {
    name: string;
    items: number;
    image: string;
  };
  width: string;
  height: string;
}

const CategoryCard = ({item, width, height}: Props) => {
  const [isHovered, setIsHovered] = useState(false);

  const borderColor = isHovered ? `1px solid ${COLORS.infoLight}` : '1px solid #dddddd';

  return (
    <Box
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      key={item.name} className="category-card cursor-pointer" style={{margin: '10px', textAlign: 'center'}}>
      <Box border={borderColor} width={width} height={height} borderRadius={'50%'} overflow={'hidden'}>
        <img src={item.image} alt={item.name} style={{width: 'inherit', height: 'inherit', borderRadius: '50%'}}/>
      </Box>
      <Box mt={2} mb={1} fontWeight="bold">{item.name}</Box>
      {isHovered ? (
        <Box className={"font-bold"} color={COLORS.info}>
          SHOP NOW
        </Box>
      ) : (
        <Box fontSize="14px" color="#888">
          ({item.items} items)
        </Box>
      )}
    </Box>
  )
}

export default CategoryCard;