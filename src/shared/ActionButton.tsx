import React from "react";
import { SelectedPage } from "./types";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { useNavbar } from "../contexts/NavbarContext";

type Props = {
  children: React.ReactNode;
};

const ActionButton = ({ children }: Props) => {
  const { setSelectedPage } = useNavbar();

  return (
    <AnchorLink
      onClick={() => setSelectedPage(SelectedPage.OurClasses)}
      className="rounded-md bg-secondary-500 px-10 py-2 transition hover:bg-primary-500 hover:text-white"
      href={`#${SelectedPage.ContactUs}`}
    >
      {children}
    </AnchorLink>
  );
};

export default ActionButton;
