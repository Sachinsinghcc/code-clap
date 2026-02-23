import Background from "/about_banner.jpg";
import NavigationV from "./NavigationV";
import NavigationH from "./NavigationH";
import MenuList from "./MenuList";

const HeaderBlock = ({ title }) => {
  return (
    <div className="aboutHeader">
      <NavigationH />
      <NavigationV />
      <MenuList />
      <p className="text-white text-3xl py-20 text-center">{title}</p>
    </div>
  );
};

export default HeaderBlock;
