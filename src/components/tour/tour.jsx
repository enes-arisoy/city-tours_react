import { useState } from "react";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { LuTimer } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

const Tour = ({
  id,
  img,
  city,
  name,
  info,
  rating,
  duration,
  reviews,
  removeTour,
}) => {
  const navigate = useNavigate();
  const [heartClicked, setHeartClicked] = useState(false);

  const handleHeartClick = () => {
    setHeartClicked(!heartClicked);
  };

  return (
    <div className="w-90 bg-white rounded-lg shadow-lg overflow-hidden m-4 relative">
      <img src={img} alt={name} />
      <IoClose
        className="absolute top-2 right-2 text-2xl bg-black text-white rounded-2xl p-1 cursor-pointer"
        onClick={() => removeTour(id)}
      />
      <div className="px-4 py-2 bg-gray-100 flex justify-between items-center">
        <div className="flex items-center gap-1">
          <span>
            <LuTimer className="text-md" />
          </span>
          <span className="text-sm text-gray-600"> {duration}</span>
        </div>
        <span className="text-sm font-semibold text-gray-600">{rating} ★</span>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-bold">{city}</h2>
          <div className="flex items-center gap-1">
            <span className="text-gray-500"> {reviews} </span>

            {heartClicked ? (
              <FaHeart
                className="text-2xl cursor-pointer text-red-500"
                onClick={handleHeartClick}
              />
            ) : (
              <CiHeart
                className="text-2xl cursor-pointer text-black"
                onClick={handleHeartClick}
              />
            )}
          </div>
        </div>

        <p className="text-gray-700">{name}</p>
        <p className="text-gray-500 text-sm">{info}</p>
      </div>
      <div>
        <button
          className="w-full bg-blue-500 text-white py-2 rounded-b-lg cursor-pointer hover:bg-blue-600 transition duration-300"
          onClick={() => navigate(`/detail/${id}`)}
        >
          Details
        </button>
      </div>
    </div>
  );
};

export default Tour;
