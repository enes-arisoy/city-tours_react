import { BsCurrencyDollar } from "react-icons/bs";

const Detail = ({ tour }) => {
  return (
    <div className=" grow bg-gray-100 p-5 rounded-lg mb-4">
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-semibold">{tour.city} Tour Details</h2>
        <div className="flex items-center text-gray-700 text-2xl font-bold">
          <strong>
            <BsCurrencyDollar className="text-2xl" />
          </strong>{" "}
          {tour.price.toFixed(2)}
        </div>
      </div>
      <div className="flex flex-col gap-3 text-gray-700 mb-4">
        <p>
          <strong>Duration:</strong> {tour.duration}
        </p>
        <p>
          <strong>Rating:</strong> {tour.rating} ★
        </p>

        <p>
          <strong>Available Dates:</strong> {tour.availableDates.join(", ")}
        </p>
        <p>
          <strong>Guide:</strong> {tour.guide}
        </p>
        <p>
          <strong>Included:</strong> {tour.included.join(", ")}
        </p>
        <p>
          <strong>Max Group Size:</strong> {tour.maxGroupSize} people
        </p>
        <p>
          <strong>Category:</strong> {tour.category}
        </p>
      </div>
      <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg cursor-pointer hover:bg-blue-600 transition duration-300 ">
        <span className=" text-white">Book Now</span>
      </button>
    </div>
  );
};

export default Detail;
