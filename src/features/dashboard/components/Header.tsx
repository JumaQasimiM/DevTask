import { Bell } from "lucide-react";
// image
import avator from "../../../assets/bg-1.png";
const Header = () => {
  return (
    <section className=" flex justify-between items-center gap-3 bg-gray-200">
      {/* serach */}
      <div className="hidden sm:flex justify-between items-center gap-3 w-2/3 md:w-1/2 rounded border-none px-3 py-2 my-3">
        <input
          type="search"
          placeholder="Search ... "
          className="w-full p-3 rounded outline-2 outline-gray-400 focus:outline-gray-600"
        />
        <button className="outline-2 outline-gray-400 rounded p-3 cursor-pointer">
          Search
        </button>
      </div>
      <div className="flex items-center gap-2 mx-4 p-2">
        <div className="relative border-r-3 border-r-gray-400 px-3">
          <Bell size={32} className="font-semibold text-gray-600" />
          <span className="absolute -top-3 right-2 w-5 h-5 flex justify-center items-center px-1 rounded-full bg-orange-600 text-white text-xs font-semibold ring-2 ring-white">
            23
          </span>
        </div>
        {/* pforfile */}
        <div className="flex flex-col leading-4">
          <span className="font-semibold text-gray-600">M.Juma </span>
          <span className="text-sm  text-gray-400">Owner</span>
        </div>
        {/* avatar */}
        <div className="relative">
          <img
            src={avator}
            alt="User Avatar"
            className="w-10 h-10 object-cover outline-0 ring-2  ring-offset-3 ring-blue-400 rounded-full cursor-pointer"
          />
          {/* Online Status */}
          <span className="absolute w-3 h-3 rounded-full bg-green-400 -bottom-1 right-0" />
        </div>
      </div>
    </section>
  );
};
export default Header;
