import { Link } from "react-router";
import logoWhite from "/logo_white_bg.png";
import logoDark from "/logo_dark_bg.png";
import appStore from "../../stores/dataStateStore";
import { useState, useEffect } from "react";

const NavigationH = () => {
  const [scrolledH, setScrolledH] = useState(false);
  const heroHeight = window.innerHeight * 0.1;

  useEffect(() => {
    const onScroll = () => setScrolledH(window.scrollY > heroHeight);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`${scrolledH ? "primaryBlueBg" : "bg-transparent"} navigationH transition-colors duration-300 lg:hidden text-white py-1 px-4 fixed top-0 left-0 w-full z-50`}
    >
      <div className="flex justify-between items-center">
        <Link to="/">
          <img
            src={scrolledH ? logoWhite : logoDark}
            alt="Code&Clap"
            className="w-25 object-cover rounded"
          />
        </Link>

        <ul className="flex gap-4 px-4 text-white">
          <Link to="/" title="Home">
            Home
          </Link>
          <Link to="/about" title="About">
            About
          </Link>
          <Link to="/services" title="Services">
            Services
          </Link>
          <Link to="/contact" title="Contact">
            Contact
          </Link>
        </ul>
      </div>
    </div>
  );
};
export default NavigationH;
