import { MENU_API_URL } from './constants';
import { useState, useEffect } from 'react';

const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    // Reset previous restaurant data
    setResInfo(null);

    fetchMenu();
  }, [resId]);

  const fetchMenu = async () => {
    try {
      const response = await fetch(MENU_API_URL + resId);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const json = await response.json();

      setResInfo(json);
    } catch (error) {
      console.error('Error fetching menu:', error);
    }
  };

  return resInfo;
};

export default useRestaurantMenu;
