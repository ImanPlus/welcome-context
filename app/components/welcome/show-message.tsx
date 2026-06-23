import { useContext } from "react";
import { LanContext } from "~/stores/languages/context";
import { languages } from "~/utils/dictionaries/languages";

export default function ShowMessage() {
  const {
    state: { lan },
  } = useContext(LanContext);
  
  // Styles
  const langStyles: Record<string, string> = {
    en: "text-blue-500",
    fr: "text-red-500",
    ar: "text-green-500",
    fa: "text-white",
  };
  const textColorClass = langStyles[lan]


  const currentLan = Object.entries(languages)
    .map(([key, value]) => ({
      lan: key,
      title: value.title,
      flag: value.flag,
      text: value.text,
    }))
    .find((item) => item.lan === lan);

  return (
    <div className="bg-gray-700 p-4 rounded flex flex-col justify-center items-center gap-4">
      <h1 className="flex gap-4 text-5xl font-bold font-serif">
        <span>{currentLan?.flag}</span>
        <span className="text-white/60">{currentLan?.title}</span>
      </h1>

      <h2 className={`${textColorClass} text-4xl font-medium`}>{currentLan?.text}</h2>
    </div>
  );
}
