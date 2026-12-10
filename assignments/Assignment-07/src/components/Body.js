import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import { RESTAURANT_DATA_API } from "../utils/constants";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";

const Body = () => {
  const [restaurantData, setRestaurantData] = useState([]);

  const fetchRestaurantData = async () => {
    try {
      const response = await fetch(RESTAURANT_DATA_API);

      const json = await response.json();
      setRestaurantData(json);
    } catch (error) {
      console.log("Error Fetching Restaurant Data", error);
    }
  };

  useEffect(() => {
    fetchRestaurantData();
  }, []);

  if (restaurantData === null) return <Shimmer />;

  return (
    <div className="body">
      <div className="search">Search</div>
      <div className="restaurant-container">
        {restaurantData.map((item) => (
          <Link
            key={item.restaurantID}
            to={"/restaurants/" + item.restaurantID}
          >
            <RestaurantCard
              name={item.restaurantName}
              address={item.addres}
              parkingLot={item.parkingLot}
              type={item.type}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
