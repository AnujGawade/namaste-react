import { useEffect, useState } from 'react';
import RestaurantCard from './RestaurantCard';
import Shimmer from './Shimmer';
import { Link } from 'react-router-dom';
import useOnlineStatus from '../utils/useOnlineStatus';
import useRestaurantData from '../utils/useRestaurantData';

const Body = () => {
  const onlineStatus = useOnlineStatus();

  const {
    listOfRestaurants,
    filteredRestaurants,
    setFilteredRestaurants,
    setSearchText,
    searchText,
  } = useRestaurantData();

  if (onlineStatus === false) {
    return (
      <p>
        Looks like you are not connected to Internet. Please check your
        connection.
      </p>
    );
  }

  return listOfRestaurants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <input
          type="text"
          className="search-box"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button
          onClick={() => {
            const filtered = listOfRestaurants.filter((res) =>
              res.info.name.toLowerCase().includes(searchText?.toLowerCase()),
            );

            setFilteredRestaurants(filtered);
          }}
        >
          Search
        </button>
        <button
          className="filter-btn"
          onClick={() => {
            const filtered = listOfRestaurants.filter(
              (item) => item.info.avgRating > 4,
            );

            setFilteredRestaurants(filtered);
          }}
        >
          Top Restaurants
        </button>
      </div>
      <div className="restaurant-container">
        {filteredRestaurants?.map((item) => (
          <Link key={item.info.id} to={'/restaurants/' + item.info.id}>
            <RestaurantCard data={item.info} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
