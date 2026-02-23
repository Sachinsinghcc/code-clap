import bgImage from "/clientBanner.jpg";
import ClientSayCarousel from "./ClientSayCarousel";
const ClientSayHome = () => {
  return (
    <div
      className="relative bg-cover "
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="">
        <div className="ml-[10%] py-4 lg:pt-4">
          <h3 className="tracking-[0.5rem] font-bold text-white text-center">
            OUR TESTIMONIALS
          </h3>
          <p className="heroBigQuote text-2xl font-bold text-white mt-5 lg:text-center">
            What Our Client Says
          </p>
          <ClientSayCarousel />
        </div>
        {/* <div className="hidden lg:block w-8 h-7 bg-[#f9f5f6] absolute right-0 top-0"></div>
        <div className="hidden lg:block w-8 h-7 bg-[#039ddb] absolute right-8 top-7"></div> */}
      </div>
    </div>
  );
};
export default ClientSayHome;
