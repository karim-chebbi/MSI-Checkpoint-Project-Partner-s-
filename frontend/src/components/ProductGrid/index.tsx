import type {FC} from "react";
import Box from "@mui/material/Box";

import type {ProductType} from '../../types';
import ProductCard from './ProductCard.tsx';
import UnderlinedHeading from "../UnderlinedHeading.tsx";
import './index.css';

type Props = {
  products?: ProductType[];
  sectionTitle?: string;
  limit?: number;
  paddingX?: string;
}

const ProductGrid: FC<Props> = ({products = [], sectionTitle = '', limit, paddingX}) => {
  // If a limit is provided, slice the product array to that limit
  const displayedProducts = limit ? products.slice(0, limit) : products;

  if (!displayedProducts.length) {
    return (
      <div className="no-products">
        <h3>No products to show</h3>
      </div>
    );
  }

  return (
    <Box my={4} px={paddingX || '0'}>
      {sectionTitle && <UnderlinedHeading label={sectionTitle}/>}
      <Box className="product-grid">
        {displayedProducts.map((product: ProductType) => (
          <ProductCard key={product.id} product={product}/>
        ))}
      </Box>
    </Box>
  );
};

export default ProductGrid;
