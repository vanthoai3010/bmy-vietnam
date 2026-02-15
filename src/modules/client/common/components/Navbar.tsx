'use client'

import NavbarMobile from "./navbar/NavbarMobile";
import NavbarDesktop from "./navbar/NavbarDesktop";

const Navbar = () => {
  return (
    <header>
      <div className="block lg:hidden">
        <NavbarMobile />
      </div>
      <div className="hidden lg:block">
        <NavbarDesktop />
      </div>
    </header>
  );
};

export default Navbar;
