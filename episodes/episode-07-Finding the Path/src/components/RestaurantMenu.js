import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import { MENU_API_URL } from "../utils/constants";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const [resInfo, setResInfo] = useState(null);

  const fetchMenu = async () => {
    try {
      const response = await fetch(MENU_API_URL + resId);

      const json = JSON.parse(response);
      setResInfo(json.data);
    } catch (error) {
      console.error("Error fetching menu:", error);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const { name, cuisines, costForTwoMessage } =
    resInfo?.cards[0]?.card?.card?.info;

  const { itemCards } =
    resInfo?.cards[2]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card;

  if (resInfo === null) return <Shimmer />;

  return (
    <div className="menu">
      <h1>{name.name}</h1>
      <h3>{cuisines.join(",")}</h3>
      <h3>{costForTwoMessage}</h3>
      <h2>Menu</h2>
      <ol>
        {itemCards.map((card) => {
          <li key={card._id}>
            {card?.card?.info?.name} -{"Rs."}
            {card?.card?.info?.price || card?.card?.info?.defaultPrice}
          </li>;
        })}
      </ol>
    </div>
  );
};

export default RestaurantMenu;
