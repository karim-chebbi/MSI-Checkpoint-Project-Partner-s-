import {useEffect} from 'react';
import Box from "@mui/material/Box";
import ProductGrid from '../../../components/ProductGrid';
import {withDefaultLayout} from "../../../layouts/DefaultLayout.tsx";
import MainHero from "../../../components/MainHero.tsx";
import './styles.css';
import ShopByCategory from "../../../components/ShopByCategory.tsx";
import Testimonials from "../../../components/Testimonials.tsx";
import ColoredProductGridOne from "./components/ColoredProductGridOne.tsx";
import ColoredProductGridTwo from "./components/ColoredProductGridTwo.tsx";
import useProducts from "../../../hooks/useProducts.ts";
import Loader from "../../../components/Loader.tsx";


const HomePage = () => {
  const {
    newProducts, popularProducts,
    loadingProducts, productsError,
    fetchPopularProducts, fetchNewProducts, fetchProducts
  } = useProducts();

  useEffect(() => {
    fetchProducts().finally();
    fetchPopularProducts().finally();
    fetchNewProducts().finally();
  }, []);

  if (loadingProducts) {
    return (
      <Loader height={'60vh'}/>
    )
  }

  if (productsError) {
    return <div className="error">{productsError}</div>;
  }

  return (
    <>
      <MainHero/>
      <Box maxWidth={'1500px'} margin={'50px auto'}>
        <ShopByCategory/>
        <ColoredProductGridOne/>
        <ProductGrid paddingX={'50px'} products={popularProducts} limit={5} sectionTitle="Popular Products"/>
        <ProductGrid paddingX={'50px'} products={newProducts} limit={5} sectionTitle="New Products"/>
        <ColoredProductGridTwo/>
        <Testimonials/>
      </Box>
    </>
  );
};

export default withDefaultLayout(HomePage);
