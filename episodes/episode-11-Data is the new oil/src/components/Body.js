import RestaurantCard, { WithPromotedLabel } from './RestaurantCard';
import Shimmer from './Shimmer';
import { Link } from 'react-router-dom';
import useOnlineStatus from '../utils/useOnlineStatus';
import useRestaurantData from '../utils/useRestaurantData';
import { useContext } from 'react';
import UserContext from '../utils/UserContext';

const Body = () => {
  const onlineStatus = useOnlineStatus();
  const { setUserName, loggedInUser } = useContext(UserContext);

  const RestaurantCardPromoted = WithPromotedLabel(RestaurantCard);

  const {
    listOfRestaurants,
    filteredRestaurants,
    setFilteredRestaurants,
    setSearchText,
    searchText,
  } = useRestaurantData();
  console.log(listOfRestaurants);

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
    <div className="">
      <div className="flex items-center">
        <div className="m-4 p-4">
          <input
            type="text"
            className="border border-black"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button
            className="px-4 py-2 bg-green-100 m-4 rounded-lg"
            onClick={() => {
              const filtered = listOfRestaurants.filter((res) =>
                res.info.name.toLowerCase().includes(searchText?.toLowerCase()),
              );

              setFilteredRestaurants(filtered);
            }}
          >
            Search
          </button>
        </div>
      </div>
      <div className="m-4 p-4">
        <button
          className="px-4 py-2 bg-gray-100 rounded-lg"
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
      <div className="m-4 p-4">
        <label>UserName: </label>
        <input
          type="text"
          className="border border-black p-2"
          value={loggedInUser}
          onChange={(e) => setUserName(e.target.value)} 
        />
      </div>
      <div className="flex flex-wrap">
        {filteredRestaurants?.map((item) => (
          <Link key={item.info.id} to={'/restaurants/' + item.info.id}>
            {/* If the Restaurant is promoted then add a promoted label to it */}
            {item.info.promoted ? (
              <RestaurantCardPromoted data={item.info} />
            ) : (
              <RestaurantCard data={item.info} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
