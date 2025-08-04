import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter, setSortBy } from '../store';

const Filters = () => {
  const dispatch = useDispatch();
  const { filters, sortBy, professionals } = useSelector(state => state.localists);

  const handleFilterChange = (filterType, value) => {
    dispatch(setFilter({ filterType, value }));
  };

  const handleSortChange = (value) => {
    dispatch(setSortBy(value));
  };

  return (
    <div className="filters-section">
      <div className="filters-row">
        <div className="filters-left">
          <select 
            className="filter-select"
            value={filters.rating}
            onChange={(e) => handleFilterChange('rating', e.target.value)}
          >
            <option value="All ratings">All ratings</option>
            <option value="5 stars">5 stars</option>
            <option value="4+ stars">4+ stars</option>
            <option value="3+ stars">3+ stars</option>
          </select>

          <select 
            className="filter-select"
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
          >
            <option value="All locations">All locations</option>
            <option value="Within 5 miles">Within 5 miles</option>
            <option value="Within 10 miles">Within 10 miles</option>
            <option value="Within 25 miles">Within 25 miles</option>
          </select>

          <select 
            className="filter-select"
            value={filters.responseTime}
            onChange={(e) => handleFilterChange('responseTime', e.target.value)}
          >
            <option value="All response times">All response times</option>
            <option value="Within 1 hour">Within 1 hour</option>
            <option value="Within 4 hours">Within 4 hours</option>
            <option value="Within 24 hours">Within 24 hours</option>
          </select>

          <span className="matches-count">{professionals.length} matches</span>
        </div>

        <div className="filters-right">
          <label style={{ fontSize: '14px', color: '#666', marginRight: '8px' }}>
            Sort by:
          </label>
          <select 
            className="sort-select"
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
          >
            <option value="best match">best match</option>
            <option value="rating">rating</option>
            <option value="distance">distance</option>
            <option value="price">price</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Filters;
