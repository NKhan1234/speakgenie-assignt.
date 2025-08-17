import { createContext, useState } from "react";
import type { ReactNode } from "react";

interface ToggleContextType {
  toggle: boolean;
  handleToggle: () => void;
}

const ToggleContext = createContext<ToggleContextType | undefined>(undefined);

interface ToggleProviderProps {
  children: ReactNode;
}

export const ToggleProvider = ({ children }: ToggleProviderProps) => {
  const [toggle, setToggle] = useState<boolean>(true);

  const handleToggle = () => setToggle((prev) => !prev);

  return (
    <ToggleContext.Provider value={{ toggle, handleToggle }}>
      {children}
    </ToggleContext.Provider>
  );
};

export default ToggleContext;
