import { use, useState } from "react";
import type { TechnologyType } from "./Type";
import Technology from "./Technology";

interface technologiesProps {
  dataPromise: Promise<TechnologyType[]>;
}

const Technologies = ({ dataPromise }: technologiesProps) => {
  const data = use(dataPromise);

  const [visitedTechnology, setVisitedTechnology] = useState<TechnologyType[]>(
    [],
  );

  return (
    <div className="my-8 container mx-auto px-8">
      <h3 className="text-4xl font-black">
        Explore the
        <span className="bg-linear-to-r from-[#EC4899]  to-[#8B5CF6] bg-clip-text text-transparent ">
          Technologies
        </span>
      </h3>
      <p className="text-[#64748B] text-xl my-4">
        Pick one technology per category to build your ideal stack.
      </p>

      <Technology
        data={data}
        visitedTechnology={visitedTechnology}
        setVisitedTechnology={setVisitedTechnology}
      />
    </div>
  );
};

export default Technologies;
//update1