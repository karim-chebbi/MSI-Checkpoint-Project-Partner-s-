import * as React from 'react';
import {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {ProductActions} from '../../../../../store/product_slice.ts';
import type {RootState} from '../../../../../store';

const {setFilters} = ProductActions;

const SearchBar = () => {
  const dispatch = useDispatch();
  const {filters} = useSelector((state: RootState) => state.products);
  const [searchTerm, setSearchTerm] = useState(filters.search || '');

  // Debounce search to avoid too many filter updates
  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      dispatch(setFilters({
        ...filters,
        search: searchTerm
      }));
    }, 300);

    return () => clearTimeout(debounceTimeout);
  }, [searchTerm, dispatch, filters]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setFilters({
      ...filters,
      search: searchTerm
    }));
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
};

export default SearchBar;
