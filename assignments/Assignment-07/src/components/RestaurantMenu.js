import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  IMAGE_URL,
  RESTAURANT_API,
  RESTAURANT_MENU_API,
} from "../utils/constants";

const RestaurantMenu = () => {
  const { id } = useParams();

  const [menuData, setMenuData] = useState([]);
  const [data, setData] = useState([]);

  const fetchRestaurantData = async () => {
    try {
      const response = await fetch(RESTAURANT_API + id);

      if (!response.ok) {
        throw new Error("Failed to fetch restaurant data");
      }

      const json = await response.json();
      setData(json);
    } catch (error) {
      console.log("Something Went Wrong!", error);
    }
  };

  const fetchRestaurantMenu = async () => {
    try {
      const response = await fetch(RESTAURANT_MENU_API + id + "/menu");

      if (!response.ok) {
        throw new Error("Failed to fetch menu");
      }

      const json = await response.json();
      setMenuData(json);
    } catch (error) {
      console.log("Something Went Wrong!", error);
    }
  };

  useEffect(() => {
    fetchRestaurantData();
    fetchRestaurantMenu();
  }, [id]);

  console.log(menuData[0]?.imageUrl);
  return (
    <div>
      <div className="restaurant-data">
        <h1>{data.restaurantName}</h1>
        <h3>{data.type}</h3>
      </div>

      <div className="menu">
        <h1>Menu</h1>
        <div>
          {menuData.map((menu) => (
            <div key={menu.itemID} className="menu-data">
              {menu.itemName} - {menu.itemPrice}
              <div className="menu-image">
                <img src={IMAGE_URL + menu?.imageUrl?.split("/").pop()} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantMenu;
