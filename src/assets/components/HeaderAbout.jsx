import Background from "/about_banner.jpg";
import NavigationV from "./NavigationV";
import MenuList from "./MenuList";

const HeaderAbout = () => {
  return (
    <div className="aboutHeader">
      <NavigationV />
      <MenuList />
      <p className="text-white text-3xl py-20 text-center">ABOUT US </p>
    </div>
  );
};

export default HeaderAbout;
