import MenuList from "./MenuList";
import NavigationH from "./NavigationH";
import NavigationV from "./NavigationV";
import HeroHome from "./HeroHome.jsx";
import WhoWeAreHome from "./WhoWeAreHome.jsx";
import ServicesHome from "./ServicesHome.jsx";
import ClientSayHome from "./ClientSayHome.jsx";
import CountersHome from "./CountersHome.jsx";
import WhyChooseUs from "./WhyChooseUsHome.jsx";
import WhyChooseUsHome from "./WhyChooseUsHome.jsx";
import AddressHome from "./AddressHome.jsx";
import Footer from "./Footer.jsx";

const Home = () => {
  return (
    <div>
      <NavigationH />
      <NavigationV />
      <MenuList />
      <HeroHome />
      <WhoWeAreHome />
      <ServicesHome />
      <ClientSayHome />
      <CountersHome />
      <WhyChooseUsHome />
      <AddressHome />
      <Footer />
    </div>
  );
};
export default Home;
