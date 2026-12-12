import TechnologyCard from "./TechnologyCard";
import type { TechnologyType } from "./Type";
import StackCard from "./StackCard";
import toast from "react-hot-toast";
import type { Dispatch, SetStateAction } from "react";

interface technologyProps {
  data: TechnologyType[];
  visitedTechnology: TechnologyType[];
  setVisitedTechnology: Dispatch<SetStateAction<TechnologyType[]>>;
}

const Technology = ({
  data,
  visitedTechnology,
  setVisitedTechnology,
}: technologyProps) => {
  return (
    <div className="grid md:grid-cols-12 sm:grid-cols-1 md:gap-4 sm:gap-2">
      <div className="md:col-span-9 sm:col-span-1">
        <div className="grid md:grid-cols-3 sm:grid-cols-1 md:gap-4 sm:gap-2">
          {data.map((tech, index) => (
            <TechnologyCard
              key={index}
              tech={tech}
              visitedTechnology={visitedTechnology}
              setVisitedTechnology={setVisitedTechnology}
            />
          ))}
        </div>
      </div>

      <div className="md:col-span-3 sm:col-span-1">
        <div className="border border-gray-200 p-6 rounded-xl">
          <h3 className="text-[25px] font-bold">Your Stack</h3>

          <div>
            {visitedTechnology.length === 0 ? (
              " "
            ) : (
              <p className="text-gray-400">
                {visitedTechnology.length} Technology Selected
              </p>
            )}
          </div>

          <div>
            {visitedTechnology.length === 0 ? (
              <div>
                <p className="text-gray-400">No technologies selected yet.</p>
                <p className="text-gray-300 px-9 py-6 border-2 border-dotted text-center my-4 w-full rounded-xl">
                  Your stack is empty
                </p>
              </div>
            ) : (
              visitedTechnology.map((t, index) => (
                <div>
                  <StackCard
                    key={index}
                    t={t}
                    visitedTechnology={visitedTechnology}
                    setVisitedTechnology={setVisitedTechnology}
                  />
                </div>
              ))
            )}
          </div>

          <div>
            {visitedTechnology.length === 0 ? (
              " "
            ) : (
              <button
                onClick={() => {
                  setVisitedTechnology([]);
                  toast.error("Clear All Stack!");
                }}
                className="w-full border-2 border-red-200 rounded-[10px] p-2 font-bold text-red-700 text-[18px] mt-16"
              >
                Remove All
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Technology;

//update0