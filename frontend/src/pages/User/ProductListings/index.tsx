import {useEffect} from "react";
import Box from "@mui/material/Box";
import {MenuItem, Select} from "@mui/material";

import ProductGrid from "../../../components/ProductGrid";
import useProducts from "../../../hooks/useProducts.ts";
import {withDefaultLayout} from "../../../layouts/DefaultLayout.tsx";
import ProductsFilter from "./ProductsFilter.tsx";
import Loader from "../../../components/Loader.tsx";

const bannerImage = 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/c/3-category_default/phones.jpg';

const ProductListings = () => {
  const {products, fetchProducts, loadingProducts} = useProducts();

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts().finally();
    }
  }, []);

  if (loadingProducts) {
    return (
      <Loader height={'60vh'}/>
    )
  }

  return (
    <Box minHeight={'50vh'} py={'100px'} className={'md:px-12'}>
      <Box maxWidth={'1500px'} px={'20px'} display={'grid'} gap={'40px'} gridTemplateColumns={'300px auto'}>
        <Box>
          <ProductsFilter/>
        </Box>
        <Box>
          <Box>
            <img src={bannerImage} alt=""/>
          </Box>
          <Box mt={4} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
            <Box>Showing {products.length} items</Box>
            <Select value={'default'}>
              <MenuItem value="default">Sort by: Default</MenuItem>
              <MenuItem value="price-asc">Price: Low to High</MenuItem>
              <MenuItem value="price-desc">Price: High to Low</MenuItem>
              <MenuItem value="name-asc">Name: A to Z</MenuItem>
              <MenuItem value="name-desc">Name: Z to A</MenuItem>
            </Select>
          </Box>
          <ProductGrid products={products}/>
        </Box>
      </Box>
    </Box>
  )
}

export default withDefaultLayout(ProductListings)