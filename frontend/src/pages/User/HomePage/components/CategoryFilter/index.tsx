import {useDispatch, useSelector} from 'react-redux';
import {ProductActions} from '../../../../../store/product_slice.ts';
import type {RootState} from '../../../../../store';
import type {ProductCategoryNames} from '../../../../../types';

const {setFilters} = ProductActions;

const CategoryFilter = () => {
  const dispatch = useDispatch();
  const {filters} = useSelector((state: RootState) => state.products);

  const categories: ProductCategoryNames[] = [
    'ELECTRONICS',
    'PHOTOGRAPHY',
    'GAMING',
    'FITNESS',
    'HOME_APPLIANCES',
    'CLOTHING',
    'BEAUTY',
    'BOOKS',
    'SPORTS',
    'TOYS'
  ];

  const handleCategoryChange = (category: ProductCategoryNames) => {
    dispatch(setFilters({
      ...filters,
      category: filters.category === category ? undefined : category
    }));
  };

  const formatCategoryName = (category: string) => {
    return category.split('_')
      .map(word => word.charAt(0) + word.slice(1).toLowerCase())
      .join(' ');
  };

  return (
    <div className="category-filter">
      <h3>Categories</h3>
      <div className="category-list">
        {categories.map((category) => (
          <label key={category} className="category-item">
            <input
              type="checkbox"
              checked={filters.category === category}
              onChange={() => handleCategoryChange(category)}
            />
            <span>{formatCategoryName(category)}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
