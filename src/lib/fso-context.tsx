import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_FSO, FSOS, type FSOMetrics } from "./fso-data";

const Ctx = createContext<{
  fso: FSOMetrics;
  setFsoByName: (n: string) => void;
}>({ fso: DEFAULT_FSO, setFsoByName: () => {} });

export function FsoProvider({ children }: { children: ReactNode }) {
  const [fso, setFso] = useState<FSOMetrics>(DEFAULT_FSO);
  useEffect(() => {
    const n = typeof window !== "undefined" ? localStorage.getItem("fso_current") : null;
    if (n) {
      const found = FSOS.find((f) => f.name === n);
      if (found) setFso(found);
    }
  }, []);
  const setFsoByName = (n: string) => {
    const found = FSOS.find((f) => f.name === n);
    if (found) {
      setFso(found);
      if (typeof window !== "undefined") localStorage.setItem("fso_current", n);
    }
  };
  return <Ctx.Provider value={{ fso, setFsoByName }}>{children}</Ctx.Provider>;
}

export const useFso = () => useContext(Ctx);
