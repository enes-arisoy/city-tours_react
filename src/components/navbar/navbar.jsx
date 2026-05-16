import { BsFillSuitcaseFill } from "react-icons/bs";
import { FaBars } from "react-icons/fa6";
const Navbar = ({ tourCount }) => {
  return (
    <nav className="flex items-center justify-between bg-gray-800 text-white py-4 px-6  shadow-md">
      <div className="relative flex items-center gap-1 ml-10">
        <BsFillSuitcaseFill className="text-5xl text-blue-400" />
        <h1 className="text-3xl font-bold text-blue-300">City Tours</h1>
        <span className="absolute -top-2 -right-8 bg-blue-400 text-white px-2 py-1 rounded-full text-md font-bold">
          {tourCount}
        </span>
      </div>
      <div className="flex text-2xl max-md:hidden">
        <ul className="flex items-center gap-16">
          <li className="cursor-pointer active:text-blue-300">Home</li>
          <li className="cursor-pointer active:text-blue-300">About</li>
          <li className="cursor-pointer active:text-blue-300">Contact</li>
        </ul>
      </div>
      <div>
        <FaBars className="text-xl md:hidden" />
      </div>
    </nav>
  );
};

export default Navbar;
