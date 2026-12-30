import { IMG_URL } from '../utils/constants';
import { useContext } from 'react';
import UserContext from '../utils/UserContext';

const RestaurantCard = ({ data }) => {
  const {
    name,
    cloudinaryImageId,
    cuisines,
    avgRating,
    costForTwo,
    sla,
    areaName,
  } = data;

  const { loggedInUser } = useContext(UserContext);

  return (
    <div className="m-4 p-4 w-[250px] rounded-lg bg-gray-100 hover:bg-gray-200">
      <img
        className="rounded-sm"
        src={IMG_URL + cloudinaryImageId}
        alt={name}
      />

      <div className="restaurant-details">
        <h3 className="font-bold py-4 text-lg">{name}</h3>
        <span className="rating">{avgRating} ⭐</span>

        <p className="cuisines">{cuisines.join(', ')}</p>

        <span>{costForTwo}</span>
        <span>{sla.deliveryTime} mins</span>

        <p>{areaName}</p>

        <p>User: {loggedInUser}</p>
      </div>
    </div>
  );
};

// Higher Order Component

// input - RestaurantCard --> RestaurantCardPromoted

export const WithPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white m-2 p-2 rounded-lg">
          Promoted
        </label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
