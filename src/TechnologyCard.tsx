import { type Dispatch, type SetStateAction } from "react";
import type { TechnologyType } from "./Type";
import { FaStar } from "react-icons/fa";
import toast from "react-hot-toast";

export interface TechnologyProp {
  tech: TechnologyType;
  visitedTechnology: TechnologyType[];
  setVisitedTechnology: Dispatch<SetStateAction<TechnologyType[]>>;
}

const TechnologyCard = ({
  tech,
  visitedTechnology,
  setVisitedTechnology,
}: TechnologyProp) => {
  const isCompleted = visitedTechnology.some((c) => c.id === tech.id);
  const handleVisited = () => {
    if (isCompleted) return toast.error("Already Completed!");
    setVisitedTechnology([...visitedTechnology, tech]);
    toast.success("Completed!");
  };

  return (
    <div
      onClick={handleVisited}
      className={`transition duration-400 hover:-translate-y-1 hover:shadow-lg`}
    >
      <div
        className={`p-6  ${isCompleted ? "cursor-not-allowed border-2 border-pink-200 rounded-xl" : "cursor-pointer border border-[#F1F5F9] rounded-xl"}`}
      >
        <div className="flex justify-between my-7">
          <img
            src={tech.icon}
            alt="techIcon"
            className="size-12 object-contain"
          />

          <div>
            <p
              className={` ${
                tech.badge == "Popular"
                  ? "bg-[#F0F9FF] border border-[#E0F2FE] text-[#0EA5E9] rounded-4xl py-2 px-4"
                  : tech.badge == "Top SQL"
                    ? "border border-[#D1FAE5] bg-[#ECFDF5] text-[#059669] rounded-4xl py-2 px-4"
                    : tech.badge == "Essential"
                      ? "border border-[#FFEDD5] bg-[#FFF7ED] text-[#EA580C] rounded-4xl py-2 px-4"
                      : tech.badge == "Top NoSQL"
                        ? "border border-[#FEE2E2] bg-[#FEF2F2] text-[#DC2626] rounded-4xl py-2 px-4"
                        : "border border-[#FEF3C7] bg-[#FFFBEB] text-[#D97706] rounded-4xl py-2 px-4"
              }`}
            >
              {tech.badge}
            </p>
          </div>
        </div>
        <p className="font-medium text-[20px] my-3">{tech.name}</p>
        <p className="text-[#64748B] text-[14px]">{tech.description}</p>
        <div className="flex justify-between my-4 text-[#64748B]">
          <p>{tech.category}</p>
          <p>{tech.difficulty}</p>
          <div className="flex items-center gap-2">
            <span>
              <FaStar className="text-yellow-400 size-3 " />
            </span>
            <p>{tech.rating}</p>
          </div>
        </div>
        <button
          className={` w-full py-2 font-bold ${isCompleted ? "cursor-not-allowed bg-pink-200 text-pink-700 rounded-xl" : "cursor-pointer text-[16px] bg-[#0A0F1D] text-white rounded-xl"}`}
        >
          {isCompleted ? "✓ Added to Stack" : " Add to Stack"}
        </button>
      </div>
    </div>
  );
};

export default TechnologyCard;
//updata