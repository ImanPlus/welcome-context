import { useReducer } from "react";
import { reducer } from "./reducer";
import { LanContext } from "./context";

export default function LanProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(reducer, { lan: "en" });

  return (
    <LanContext.Provider value={{ state, dispatch }}>
      {children}
    </LanContext.Provider>
  );
}
