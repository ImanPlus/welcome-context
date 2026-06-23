import { SelectGroups } from "./select-groups";
import ShowMessage from "./show-message";


export default function Welcome() {
  return (
    <div className="container mx-auto rounded p-4 dark">
      <div className="flex flex-col gap-5">
        <SelectGroups />
        <ShowMessage />
      </div>
    </div>
  );
}