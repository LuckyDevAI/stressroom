import { createContext, ReactNode, useContext, useEffect, useState } from "react";

const KEY = "sr_safe_mode";

interface Ctx {
  safeMode: boolean;
  setSafeMode: (v: boolean) => void;
  toggle: () => void;
}

const SafeModeCtx = createContext<Ctx>({
  safeMode: false,
  setSafeMode: () => {},
  toggle: () => {},
});

export const SafeModeProvider = ({ children }: { children: ReactNode }) => {
  const [safeMode, setSafeModeState] = useState(false);

  useEffect(() => {
    try { setSafeModeState(localStorage.getItem(KEY) === "1"); } catch {}
  }, []);

  const setSafeMode = (v: boolean) => {
    setSafeModeState(v);
    try { localStorage.setItem(KEY, v ? "1" : "0"); } catch {}
  };

  return (
    <SafeModeCtx.Provider value={{ safeMode, setSafeMode, toggle: () => setSafeMode(!safeMode) }}>
      {children}
    </SafeModeCtx.Provider>
  );
};

export const useSafeMode = () => useContext(SafeModeCtx);