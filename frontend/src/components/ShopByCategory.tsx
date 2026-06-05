import {useEffect, useState} from "react";
import Box from "@mui/material/Box";
import UnderlinedHeading from "./UnderlinedHeading";
import CategoryCard from "./CategoryCard";

const categoryData = [
  {
    name: 'Android TV',
    items: 18,
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/modules/cz_categoryimagelist/views/img/17-cz_categoryimagelist.jpg',
  },
  {
    name: 'Game Controllers',
    items: 13,
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/modules/cz_categoryimagelist/views/img/21-cz_categoryimagelist.jpg',
  },
  {
    name: 'Laptops',
    items: 85,
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/modules/cz_categoryimagelist/views/img/13-cz_categoryimagelist.jpg',
  },
  {
    name: 'Tablets',
    items: 57,
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/modules/cz_categoryimagelist/views/img/4-cz_categoryimagelist.jpg',
  },
  {
    name: 'Accessories',
    items: 110,
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/modules/cz_categoryimagelist/views/img/20-cz_categoryimagelist.jpg',
  },
  {
    name: 'Headphones',
    items: 73,
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/modules/cz_categoryimagelist/views/img/22-cz_categoryimagelist.jpg',
  },
]

const ShopByCategory = () => {
  const [imageDimension, setImageDimension] = useState({width: 150, height: 150});

  const widthPx = `${imageDimension.width}px`;
  const heightPx = `${imageDimension.height}px`;

  const handleResize = () => {
    const width = window.innerWidth;
    if (width < 600) {
      setImageDimension({width: 100, height: 100});
    } else if (width < 900) {
      setImageDimension({width: 120, height: 120});
    } else {
      const maxLayoutWidth = 1500;
      const value = Math.floor((maxLayoutWidth - 200) / 6);
      setImageDimension({width: value, height: value});
    }
  };

  const cards = categoryData.map((item) => {
    return <CategoryCard key={item.name} width={widthPx} height={heightPx} item={item}/>
  });

  useEffect(() => {
    handleResize(); // Set initial size based on current window width
  }, []);

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [])

  return (
    <Box mb={3} px={'50px'}>
      <UnderlinedHeading label={'Shop By Category'}/>

      <Box display={'flex'} justifyContent={'space-between'}>
        {cards}
      </Box>
    </Box>
  );
}

export default ShopByCategory;