import Box from "@mui/material/Box";
import UnderlinedHeading from "../../../components/UnderlinedHeading.tsx";
import FilterCheckbox from "./FilterCheckbox.tsx";
import styled from "styled-components";
import ProductGrid from "../../../components/ProductGrid";
import useProducts from "../../../hooks/useProducts.ts";

const bannerImage = 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/modules/cz_leftbanner/views/img/left-banner-1.jpg';

const ProductsFilter = () => {
  const {newProducts} = useProducts();

  return (
    <Box>
      <UnderlinedHeading label={'Filter By'}/>

      <Box mb={3}>
        <Box fontWeight={500} mb={1}>Categories</Box>
        <FilterCheckbox checked={true} label={'SmartPhones'}/>
        <FilterCheckbox label={'Tablets'}/>
        <FilterCheckbox label={'Accessories'}/>
        <FilterCheckbox label={'Smart Watches'}/>
        <FilterCheckbox label={'Laptops'}/>
        <FilterCheckbox label={'Desktops'}/>
        <FilterCheckbox label={'Monitors'}/>
        <FilterCheckbox label={'Printers'}/>
        <FilterCheckbox label={'Cameras'}/>
      </Box>

      <Box mb={3}>
        <Box fontWeight={500} mb={1}>Availability</Box>
        <FilterCheckbox label={'In Stock'}/>
        <FilterCheckbox label={'Not Available'}/>
      </Box>

      <Box mb={3}>
        <Box fontWeight={500} mb={1}>Selections</Box>
        <FilterCheckbox label={'Discounted'}/>
        <FilterCheckbox label={'New Product'}/>
      </Box>

      <Box mb={3}>
        <Box fontWeight={500} mb={1}>Condition</Box>
        <FilterCheckbox label={'New'}/>
        <FilterCheckbox label={'Refurbished'}/>
        <FilterCheckbox label={'Used'}/>
      </Box>

      <BannerImage src={bannerImage}/>

      {newProducts.length > 0 && (
        <Box>
          <ProductGrid sectionTitle={'New Products'} products={newProducts.slice(0, 3)}/>
        </Box>
      )}
    </Box>
  )
}

export default ProductsFilter;

const BannerImage = styled.img`
    width: 100%;
    border-radius: 10px;
`;