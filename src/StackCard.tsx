import type { Dispatch, SetStateAction } from "react";
import type { TechnologyType } from "./Type";
import { X } from "lucide-react";
import toast from "react-hot-toast";

export interface StackProp {
  t: TechnologyType;
  visitedTechnology: TechnologyType[];
  setVisitedTechnology: Dispatch<SetStateAction<TechnologyType[]>>;
}

const StackCard = ({
  t,
  visitedTechnology,
  setVisitedTechnology,
}: StackProp) => {
  const handleVisited = () => {
    const newVisitedTechnology = visitedTechnology.filter((i) => i.id !== t.id);
    setVisitedTechnology(newVisitedTechnology);
    toast.error("Removed!");
  };
  return (
    <div>
      <div className="border border-gray-300 rounded-[20px] px-4 mt-2 py-2">
        <div className="flex justify-between">
          <div className="flex gap-4 items-center">
            <img src={t.icon} alt="techIcon" className="size-8" />
            <div>
              <p className="font-medium text-[20px]">{t.name}</p>
              <p className="text-[15px] text-gray-400">{t.category}</p>
            </div>
          </div>
          <button onClick={handleVisited}>
            <X />
          </button>
        </div>
      </div>
    </div>
  );
};

export default StackCard;
//update