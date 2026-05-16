import Tour from "../tour/tour";

const TourList = ({ tours, removeTour }) => {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Available Tours</h2>
      <div className="flex flex-wrap justify-center mt-6">
        {tours.map((tour) => (
          <Tour key={tour.id} {...tour} removeTour={removeTour} />
        ))}
      </div>
    </div>
  );
};

export default TourList;
