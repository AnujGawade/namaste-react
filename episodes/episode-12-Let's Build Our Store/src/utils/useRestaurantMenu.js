import { MENU_API_URL } from './constants';
import { useState, useEffect } from 'react';

const useRestaurantMenu = (id) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    // Reset previous restaurant data
    setResInfo(null);

    fetchMenu();
  }, [id]);

  const fetchMenu = async () => {
    try {
      const response = await fetch(
        `https://www.zomato.com/webroutes/getPage?page_url=/mumbai/la-pinoz-pizza-matunga-east/order&location=&isMobile=0
`,
      );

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
