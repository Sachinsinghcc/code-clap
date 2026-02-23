import { Link } from "react-router";
import appStore from "../../stores/dataStateStore.js";

const MenuList = () => {
  const isMenuClicked = appStore((state) => state.isMenuClicked);
  const closeMenu = appStore((state) => state.closeMenu);
  const handleNavigation = () => {
    closeMenu();
  };
  return (
    <div>
      <div
        className={`
    ${isMenuClicked ? "menuListOpen" : ""}
    flex flex-col
    px-8 primaryBlueBg h-screen w-[80%]
    z-50 absolute top-0 text-xl text-white pt-4
    menuBase
  `}
      >
        <Link
          to="/"
          title="Home"
          className="border-white border-b py-2"
          onClick={handleNavigation}
        >
          Home
        </Link>
        <Link
          to="/about"
          title="About"
          className="border-white border-b py-2"
          onClick={handleNavigation}
        >
          About
        </Link>
        <Link
          to="/services"
          title="Services"
          className="border-white border-b py-2"
          onClick={handleNavigation}
        >
          Services
        </Link>
        <Link
          to="/contact"
          title="Contact"
          className="border-white border-b py-2"
          onClick={handleNavigation}
        >
          Contact
        </Link>
      </div>
    </div>
  );
};

export default MenuList;
