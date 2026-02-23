import Slider from "react-slick";
import ClientSayCard from "./ClientSayCard";

const ClientSayCarousel = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 5000,
    pauseOnHover: true,
  };

  return (
    <div className="slider-container w-[90%] mt-[5%] lg:pb-40 lg:pt-20">
      <Slider {...settings}>
        <div>
          <ClientSayCard />
        </div>
        <div>
          <ClientSayCard />
        </div>
        <div>
          <ClientSayCard />
        </div>
      </Slider>
    </div>
  );
};

export default ClientSayCarousel;
