import type { TechnologyType } from "./Type";

export interface counterProp {
  visitedTechnology: TechnologyType[];
}
const Counter = ({ visitedTechnology }: counterProp) => {
  return (
    <div>
      <p>{visitedTechnology.length} </p>
      <p>Technology Selected </p>
    </div>
  );
};

export default Counter;
// counter component