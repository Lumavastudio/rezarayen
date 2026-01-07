// context/ModeContext.tsx
"use client";

import { createContext, useContext, useState } from "react";

export type Mode = "neutral" | "motion" | "experimental" | "design";

const ModeContext = createContext<{
  mode: Mode;
  setMode: (m: Mode) => void;
}>({
  mode: "neutral",
  setMode: () => {},
});

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("neutral");

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export const useMode = () => useContext(ModeContext);
