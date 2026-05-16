import { useState } from "react";
import Navbar from './components/navbar/navbar';
import TourList from './components/tourList/tourList';
import { tours } from './utils/tourData';

const App = () => {
  const [tourData, setTourData] = useState(tours);

  const removeTour = (id) => {
    const newTours = tourData.filter((tour) => tour.id !== id);
    setTourData(newTours);
  };

  return (
    <div>
      <Navbar tourCount={tourData.length} />
      <TourList tours={tourData} removeTour={removeTour} />
    </div>
  );
};

export default App;
