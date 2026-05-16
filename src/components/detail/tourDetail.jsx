import { useParams } from "react-router-dom";
import { tours } from "../../utils/tourData";
import { TiArrowBack } from "react-icons/ti";
import Detail from "./detail";

const TourDetail = () => {
  const { id } = useParams();
  const tour = tours.find((tour) => tour.id === Number(id));

  return (
    <div className="flex flex-col p-12">
      <div
        className="flex items-center gap-2 mb-6 cursor-pointer"
        onClick={() => window.history.back()}
      >
        <TiArrowBack className="flex-start text-3xl cursor-pointer text-black " />
        <p>Back to Tour List</p>
      </div>
      <div className="flex max-md:flex-wrap gap-8 md:w-4/5 mx-auto bg-white rounded-lg shadow-lg p-6 mb-8">
        <Detail tour={tour} />
        <div>
          <img
            src={tour.img}
            alt={tour.name}
            className="w-full mx-auto object-contain mb-4 rounded-lg"
          />
        </div>
      </div>
      <h1 className="text-3xl font-bold mb-4">{tour.name}</h1>
      <p className="text-gray-700 mb-4">{tour.details}</p>
    </div>
  );
};

export default TourDetail;
