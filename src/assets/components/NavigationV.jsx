import { IoMdMenu } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";
import logoWhite from "/logo_white_bg.png";
import logoDark from "/logo_dark_bg.png";
import appStore from "../../stores/dataStateStore";
import { useState, useEffect } from "react";
import { useLocation } from "react-router";
useLocation;

const NavigationV = () => {
  const location = useLocation();
  const closeMenu = appStore((state) => state.closeMenu);

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);
  const [scrolled, setScrolled] = useState(false);
  const heroHeight = window.innerHeight * 0.1;

  // Only track scroll here
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > heroHeight);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isMenuClicked = appStore((state) => state.isMenuClicked);
  const setMenu = appStore((state) => state.setMenu);

  return (
    <div
      className={`${scrolled ? "primaryBlueBg" : "bg-transparent"} transition-colors duration-300 lg:hidden text-white py-2 px-4 fixed top-0 left-0 w-full z-50`}
    >
      <div className="flex justify-between items-center text-2xl">
        <img
          src={scrolled ? logoWhite : logoDark}
          alt="Code&Clap"
          className="w-30 object-cover rounded"
        />
        {isMenuClicked ? (
          <IoCloseSharp className="text-4xl" onClick={setMenu} />
        ) : (
          <IoMdMenu className="text-4xl" onClick={setMenu} />
        )}
      </div>
    </div>
  );
};
export default NavigationV;
