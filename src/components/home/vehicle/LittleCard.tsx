import { GoArrowUpRight } from "react-icons/go";
import { sahne } from "../../../utils";
import { BsGithub } from "react-icons/bs";

const LittleCard = () => {
  return (
    <div className="absolute left-4 bottom-4">
      <div className="w-100 h-40 flex border border-white/20 shadow-lg rounded-xl overflow-hidden">
        <div className="w-2/5 h-full bg-black">
          <img src={sahne} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative w-3/5 h-full flex flex-col justify-end">
          <div className="absolute left-2 top-2 flex items-center gap-1">
            <a
              href="https://www.sahnesen.com"
              className="w-6 h-6 cursor-pointer border border-white/20 rounded-full flex items-center justify-center"
            >
              <GoArrowUpRight />
            </a>
            <a className="w-6 h-6 cursor-pointer border border-white/20 rounded-full flex items-center justify-center">
              <BsGithub />
            </a>
          </div>
          <div className="relative w-full flex flex-col p-2">
            <h2 className="text-black text-2xl">Sahnesen</h2>
            <span className="text-black/40 text-xs line-clamp-2">
              Sahnedeysen, sahnesen.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LittleCard;
