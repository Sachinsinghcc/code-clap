import HeaderBlock from "./HeaderBlock";
import Background from "/gradient.png";
import Footer from "./Footer";
const Services = () => {
  return (
    <div>
      <HeaderBlock title="SERVICES" />
      <h1 className="text-center p-10 text-3xl primaryBlueFont">
        YOU NAME IT, WE HAVE IT
      </h1>
      <div className="grid grid-cols-2 gap-4 px-4 gap-y-3 lg:grid-cols-3 lg:gap-4 lg:px-8">
        <div
          className="flex flex-col px-10 py-10 justify-center rounded relative"
          style={{ background: `url(${Background})` }}
        >
          <span className="text-center absolute top-2 left-[45%] text-2xl">
            ➕
          </span>
          <span className="text-center text-white text-lg font-bold">
            New Service Request
          </span>
        </div>
        <div
          className="flex flex-col px-10 py-10 justify-center rounded relative"
          style={{ background: `url(${Background})` }}
        >
          <span className="text-center absolute top-2 left-[45%] text-2xl">
            🔄
          </span>
          <span className="text-center text-white text-lg font-bold">
            Change Request
          </span>
        </div>
        <div
          className="flex flex-col px-10 py-10 justify-center rounded relative"
          style={{ background: `url(${Background})` }}
        >
          <span className="text-center absolute top-2 left-[45%] text-2xl">
            ⚙️
          </span>
          <span className="text-center text-white text-lg font-bold">
            Dedicated Enhancements
          </span>
        </div>
        <div
          className="flex flex-col px-10 py-10 justify-center rounded relative"
          style={{ background: `url(${Background})` }}
        >
          <span className="text-center absolute top-2 left-[45%] text-2xl">
            📦
          </span>
          <span className="text-center text-white text-lg font-bold">
            Data Migration Servies
          </span>
        </div>
        <div
          className="flex flex-col px-10 py-10 justify-center rounded relative"
          style={{ background: `url(${Background})` }}
        >
          <span className="text-center absolute top-2 left-[45%] text-2xl">
            📊
          </span>
          <span className="text-center text-white text-lg font-bold">
            Reports From Scratch
          </span>
        </div>
        <div
          className="flex flex-col px-10 py-10 justify-center rounded relative"
          style={{ background: `url(${Background})` }}
        >
          <span className="text-center absolute top-2 left-[45%] text-2xl">
            📱
          </span>
          <span className="text-center text-white text-lg font-bold">
            SAPUI5/FIORI Apps
          </span>
        </div>
        <div
          className="flex flex-col px-10 py-10 justify-center rounded relative"
          style={{ background: `url(${Background})` }}
        >
          <span className="text-center absolute top-2 left-[45%] text-2xl">
            🚀
          </span>
          <span className="text-center text-white text-lg font-bold">
            CDS Views to Enhance Report/Application Performance
          </span>
        </div>
        <div
          className="flex flex-col px-10 py-10 justify-center rounded relative lg:col-span-2"
          style={{ background: `url(${Background})` }}
        >
          <span className="text-center absolute top-2 left-[45%] text-2xl">
            🔍
          </span>
          <span className="text-center text-white text-lg font-bold">
            Custom Solution Analysis
          </span>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Services;
