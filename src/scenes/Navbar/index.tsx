import { useEffect, useState } from "react";
import { useNavbar } from "../../contexts/NavbarContext";
import useMediaQuery from "../../hooks/useMediaQuery";
import { SelectedPage } from "../../shared/types";

import Logo from "@/assets/Logo.png";

import { Bars3Icon } from "@heroicons/react/24/solid";
import DesktopNav from "./DesktopNav";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const { isMenuToggled, toggleMenu, setSelectedPage } = useNavbar();
  const [isAtTop, setIsAtTop] = useState<boolean>(true);

  const flexBetween = "flex items-center justify-between";
  const navBgColor = !isAtTop
    ? "bg-primary-100 drop-shadow transition duration-[500ms]"
    : "";

  const isAboveMediumScreens = useMediaQuery("(min-width: 1060px)");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setIsAtTop(true);
        setSelectedPage(SelectedPage.Home);
      } else {
        setIsAtTop(false);
      }
    };

    document.addEventListener("scroll", handleScroll);

    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav>
      <div
        className={`${navBgColor} ${flexBetween} fixed top-0 z-50 w-full py-6`}
      >
        <div className={`${flexBetween} mx-auto w-5/6`}>
          <div className={`${flexBetween} w-full gap-16`}>
            {/* RIGHT SIDE */}
            <img src={Logo} alt="logo" />

            {/* LEFT SIDE */}
            {isAboveMediumScreens ? (
              <DesktopNav />
            ) : (
              <button
                title="toggle menu"
                className="rounded-full bg-secondary-500 p-2"
                onClick={toggleMenu}
              >
                <Bars3Icon className="size-6 h-6 text-white" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {!isAboveMediumScreens && isMenuToggled && <MobileMenu />}
    </nav>
  );
};

export default Navbar;
