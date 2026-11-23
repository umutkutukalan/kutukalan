import { Link } from "react-router-dom";
import AboutItem from "./homeborder/AboutItem";
// import DesktopApp from "./homeborder/DesktopApp";
import MobilApp from "./homeborder/MobilApp";
import WebSites from "./homeborder/WebSites";
import { FaStarHalf } from "react-icons/fa";
import { projectbanner } from "../../utils";

const HomeBorder = () => {
  return (
    <>
      {/* Desktop and Tablet View */}
      <div className="w-full relative hidden md:flex flex-col gap-3 oswald-300">
        <div className="w-full h-full overflow-hidden shadow-2xl relative gap-2 grid grid-cols-2 auto-rows-fr">
          <div className="w-full h-full flex grid grid-cols-2 gap-3">
            <div className="relative w-full h-[clamp(350px,24vw,400px)] 3xl:h-[clamp(600px,24vw,700px)] 4xl:h-[clamp(600px,24vw,700px)] overflow-hidden grid grid-cols-1 gap-2 items-center">
              <AboutItem />
            </div>
            <div className="relative w-full h-[clamp(350px,24vw,400px)] 3xl:h-[clamp(600px,24vw,700px)] 4xl:h-[clamp(600px,24vw,700px)] overflow-hidden grid grid-cols-1 gap-2 items-center">
              <MobilApp />
            </div>
          </div>
          <div className="sm:h-full h-[clamp(280px,32vw,300px)] w-full overflow-hidden md:rounded-xl oswald-400 relative md:flex hidden">
            <li className="w-full h-full bg-gray-200 rounded-lg overflow-hidden relative group">
              <Link
                to="/projects"
                className="absolute inset-0 z-10 flex flex-col justify-center items-center"
              >
                <div className="flex flex-col text-[10px]">
                  <div className="absolute right-2 top-2 flex items-center">
                    <FaStarHalf className="text-blue-700" size={24} />
                    <h2 className="text-2xl 2xl:text-3xl oswald-400">
                      PROJELER
                    </h2>
                  </div>
                </div>
              </Link>
              <div className="absolute inset-0 bg-black/40 z-5"></div>
              <div className="absolute inset-0">
                <img
                  src={projectbanner}
                  alt=""
                  className="w-full h-full object-cover object-[center_25%] group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            </li>
          </div>
        </div>

        <div className="w-full h-full overflow-hidden shadow-2xl relative gap-2 md:rounded-xl">
          <div className="h-[clamp(550px,32vw,700px)] 3xl:h-[clamp(600px,32vw,700px)] 4xl:h-[clamp(700px,32vw,800px)] w-full overflow-hidden md:rounded-xl oswald-400 relative md:flex hidden">
            <WebSites />
          </div>
        </div>
      </div>

      {/* Mobile layout */}
      <div className="w-full relative md:hidden flex flex-col gap-3 oswald-300">
        <div className="w-full h-full overflow-hidden shadow-2xl relative gap-2 grid grid-cols-2 auto-rows-fr">
          <div className="relative w-full h-[clamp(350px,24vw,400px)] 3xl:h-[clamp(600px,24vw,700px)] 4xl:h-[clamp(600px,24vw,700px)] overflow-hidden grid grid-cols-1 gap-2 items-center">
            <AboutItem />
          </div>
          <div className="relative w-full h-[clamp(350px,24vw,400px)] 3xl:h-[clamp(600px,24vw,700px)] 4xl:h-[clamp(600px,24vw,700px)] overflow-hidden grid grid-cols-1 gap-2 items-center">
            <MobilApp />
          </div>
        </div>

        <div className="w-full h-full overflow-hidden shadow-2xl relative gap-3 grid grid-cols-1">
          <div className="h-[clamp(260px,60vw,360px)] w-full rounded-lg overflow-hidden oswald-400 relative">
            <WebSites />
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeBorder;
