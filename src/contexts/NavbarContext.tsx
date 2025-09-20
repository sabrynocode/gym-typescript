import { createContext, useContext, useState, type ReactNode } from "react";
import { SelectedPage } from "../shared/types";

type NavbarContextType = {
  selectedPage: SelectedPage;
  setSelectedPage: (value: SelectedPage) => void;
  isMenuToggled: boolean;
  toggleMenu: () => void;
};

const NavbarContext = createContext<NavbarContextType | undefined>(undefined);

export const NavbarProvider = ({ children }: { children: ReactNode }) => {
  const [selectedPage, setSelectedPage] = useState<SelectedPage>(
    SelectedPage.Home,
  );
  const [isMenuToggled, setIsMenuToggled] = useState<boolean>(false);
  const toggleMenu = () => setIsMenuToggled((prev) => !prev);

  return (
    <NavbarContext.Provider
      value={{ selectedPage, setSelectedPage, isMenuToggled, toggleMenu }}
    >
      {children}
    </NavbarContext.Provider>
  );
};

export const useNavbar = () => {
  const context = useContext(NavbarContext);

  if (!context) throw new Error("useNavbar must be used within NavbarProvider");

  return context;
};
