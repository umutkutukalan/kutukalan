import { GoArrowUpRight } from "react-icons/go";
import { sahnesenbanner } from "../utils";
import MusicBar from "./musics/MusicBar";
import MusicQueueList from "./musics/MusicQueueList";
// import MusicQueueList from "./musics/MusicQueueList";

const Queque = () => {
  return (
    <div className="hidden xl:flex xl:flex-col justify-between xl:gap-5 w-[clamp(15rem,30vw,45rem)] p-5 fixed h-[100svh] right-0 top-0 border-l border-white/10 z-100 hide-scrollbar overflow-y-auto pointer-events-auto">
      <ul className="flex flex-col gap-5">
        <li className="w-full h-55 rounded-lg flex items-center overflow-hidden relative">
          <div className="w-full h-full relative">
            <div className="absolute left-2 bottom-2">
              <a
                href="https://www.sahnesen.com"
                className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center"
              >
                <GoArrowUpRight />
              </a>
            </div>
            <div className="w-full h-full">
              <img
                src={sahnesenbanner}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </li>
        {/* <li className="w-full h-30 rounded-lg flex items-center overflow-hidden relative border border-white/20">
          <div className="w-full h-full relative">
            <div className="absolute left-2 top-2">
              <a
                href="https://cozy-room-kappa.vercel.app/"
                className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center"
              >
                <GoArrowUpRight />
              </a>
            </div>
            <div className="w-full h-full">
              <img
                src={cozyroom}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </li> */}
      </ul>
      <MusicQueueList />
      <div className="min-h-[400px] max-h-[600px]">
        <MusicBar />
      </div>
    </div>
  );
};

export default Queque;
