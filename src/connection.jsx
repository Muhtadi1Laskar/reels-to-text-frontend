import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api';

const Ctx = createContext({ online: null, setOnline() {} });
export const useConnection = () => useContext(Ctx);

// online: null = checking, true = connected, false = unreachable
export function ConnectionProvider({ children }) {
  const [online, setOnline] = useState(null);
  useEffect(() => {
    api('/videos/all/').then(() => setOnline(true), () => setOnline(false));
  }, []);
  return <Ctx.Provider value={{ online, setOnline }}>{children}</Ctx.Provider>;
}
