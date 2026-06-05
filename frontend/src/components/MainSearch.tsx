import React, {useMemo, useState} from "react";
import {Box} from "@mui/material";
import {COLORS, PRODUCT_IMAGE_PLACEHOLDER} from "../constants.ts";
import {useDispatch, useSelector} from "react-redux";
import type {RootState} from "../store";
import {ProductActions} from "../store/product_slice.ts";
import styled from "styled-components";

const MainSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const {products, filters} = useSelector((state: RootState) => state.products);
  const dispatch = useDispatch();

  const clearSearch = () => {
    setSearchQuery('');
    // Optionally, you can also reset filters if needed
    dispatch(ProductActions.clearFilters());
  }

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (filters.category && product.category !== filters.category) {
        return false;
      }

      // Price range filter
      if (filters.minPrice && product.price < filters.minPrice) {
        return false;
      }
      if (filters.maxPrice && product.price > filters.maxPrice) {
        return false;
      }

      // Search filter
      return !(searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()));
    })
  }, [products, filters, searchQuery]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const renderSearchResultContent = () => {
    if (searchQuery.length < 3) {
      return (
        <Box textAlign={'center'} className={'opacity-50'}>
          <Box>Type at least 3 characters to search</Box>
        </Box>
      )
    }

    if (filteredProducts.length > 0) {
      const firstFiveProducts = filteredProducts.slice(0, 5);
      const showSeeMore = filteredProducts.length > 5;
      return (
        <Box>
          {firstFiveProducts.map((product) => (
            <Box key={product.id} mb={2} p={1} border={'1px solid #dddddd4f'} borderRadius={'4px'} display={'flex'}
                 gap={2} alignItems={'flex-start'}>
              <Box>
                <SearchResultImage src={PRODUCT_IMAGE_PLACEHOLDER}/>
              </Box>
              <Box>
                <Box fontWeight={'bold'}>{product.name}</Box>
                <Box color={'#888'}>${product.price.toFixed(2)}</Box>
              </Box>
            </Box>
          ))}
          {showSeeMore && (
            <Box className={'opacity-50'}>
              <Box>See More Results</Box>
            </Box>
          )}
        </Box>
      );
    }

    return (
      <Box textAlign={'center'}>
        <Box border={'1px solid #dddddd'} py={1} fontSize={'16px'} mb={2}>No item found</Box>
        <Box className={'opacity-50'}>
          <Box>The search result for "{searchQuery}"</Box>
          <Box>(0 results have been found)</Box>
        </Box>
      </Box>
    )
  }

  return (
    <Box position={'relative'}>
      <Box
        px={2} borderRadius={'3px'} color={COLORS.black} bgcolor={COLORS.white}
        display={'inline-flex'} gap={2} alignItems={'center'}
      >
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          style={{
            width: '600px',
            height: '48px',
            border: 'none',
            borderRadius: '4px',
            outline: 'none'
          }}
          placeholder={'Search for products, brands and more...'}
        />

        <Box>
          {searchQuery ? (
            <button className={'cursor-pointer'} onClick={clearSearch}>
              <i className="fa-solid fa-close"></i>
            </button>
          ) : (
            <i className="fa-solid fa-magnifying-glass"></i>
          )}
        </Box>
      </Box>

      {searchQuery && (
        <Box
          color={'black'} padding={'20px'} borderRadius={'8px'} position={'absolute'} border={'1px solid #dddddd4f'}
          bgcolor={'white'} zIndex={2} top={'55px'} left={0} right={0} minHeight={'50px'}>
          {renderSearchResultContent()}
        </Box>
      )}
    </Box>
  )
}

export default MainSearch;

const SearchResultImage = styled.img`
    width: 50px;
    height: 50px;
    object-fit: cover;
    border-radius: 4px;
`;