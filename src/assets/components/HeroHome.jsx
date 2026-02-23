import backgroundVideo from "/CNC.mp4";

const HeroHome = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={backgroundVideo} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h3 className="text-rose-200 heroBigQuote text-2xl sm:text-3xl md:text-4xl">
          WELCOME TO CODE&CLAP
        </h3>

        <p className="mt-4 text-white heroBigQuote text-3xl sm:text-5xl lg:text-7xl leading-tight">
          Powering Businesses with Intelligent
          <span className="primaryBlueFont px-2">SAP</span>
          Solutions
        </p>
      </div>
    </div>
  );
};

export default HeroHome;
