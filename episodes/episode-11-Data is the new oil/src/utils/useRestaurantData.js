import { RESTAURANT_DATA } from './constants';
import { useEffect, useState } from 'react';

const useRestaurantData = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const response = await fetch(RESTAURANT_DATA);
    const json = await response.json();
    setListOfRestaurants(
      json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants,
    );
    setFilteredRestaurants(
      json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants,
    );
  };

  return {
    listOfRestaurants,
    filteredRestaurants,
    setFilteredRestaurants,
    setSearchText,
    searchText,
  };
};

export default useRestaurantData;
