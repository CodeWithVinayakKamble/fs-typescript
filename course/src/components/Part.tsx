import { assertNever } from "../utils";
import type { PartProps } from "../types";

const Part = ({ part }: PartProps) => {
  const renderDetails = () => {
    switch (part.kind) {
      case "basic":
        return <i>{part.description}</i>;
      case "group":
        return <span>project exercises {part.groupProjectCount}</span>;
      case "background":
        return (
          <div>
            <i>{part.description}</i>
            <div>submit to {part.backgroundMaterial}</div>
          </div>
        );
      case "special":
        return (
          <div>
            <i>{part.description}</i>
            <div>required skills: {part.requirements.join(", ")}</div>
          </div>
        );
      default:
        return assertNever(part);
    }
  };

  return (
    <div style={{ marginBottom: "1em" }}>
      <strong>
        {part.name} {part.exerciseCount}
      </strong>
      <div>{renderDetails()}</div>
    </div>
  );
};

export default Part;
