import Shimmer from './Shimmer';
import { useParams } from 'react-router-dom';
import useRestaurantMenu from '../utils/useRestaurantMenu';

const RestaurantMenu = () => {
  const { resId } = useParams();

  const resInfo = useRestaurantMenu(resId);

  if (resInfo === null) return <Shimmer />;

  const { name, cuisines, costForTwoMessage } =
    resInfo?.cards?.[0]?.card?.card?.info || {};

  const itemCards =
    resInfo?.cards?.[2]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.[1]?.card
      ?.card?.itemCards || [];

  return (
    <div className="menu">
      <h1>{name}</h1>

      <h3>{cuisines?.join(', ')}</h3>

      <h3>{costForTwoMessage}</h3>

      <h2>Menu</h2>

      <ol>
        {itemCards.map((card) => (
          <li key={card?.card?.info?.id}>
            {card?.card?.info?.name} - Rs.
            {(card?.card?.info?.price ?? card?.card?.info?.defaultPrice) / 100}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default RestaurantMenu;
