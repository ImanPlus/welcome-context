import { useContext } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { LanContext } from "~/stores/languages/context";
import { languages } from "~/utils/dictionaries/languages";

export function SelectGroups() {
  const items = Object.entries(languages).map(([key, value]) => ({
    lan: key,
    title: value.title,
    flag: value.flag,
  }));

  const {
    state: { lan },
    dispatch,
  } = useContext(LanContext);

  const handleLanguageChange = (newLan: string) => {
    dispatch({ type: "SET_LANGUAGE", payload: newLan });
  };

  return (
    <Select onValueChange={handleLanguageChange} value={lan}>
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder="Select a language" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Languages</SelectLabel>
          {items.length !== 0 &&
            items.map((item) => (
              <SelectItem key={item.lan} value={item.lan}>
                {item.flag} {item.title}
              </SelectItem>
            ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
