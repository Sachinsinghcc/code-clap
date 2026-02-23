const CountersHome = () => {
  return (
    <div className="px-4 py-10 bg-[#f9f5f6]">
      <div className="grid grid-cols-2 items-center ">
        <div className="border-r-gray-400 border-r pr-2 py-4">
          <h4 className="text-xl text-[#039ddb] font-bold text-center">
            ❐ Projects Sucess
          </h4>
          <p className="text-5xl mt-20 text-center text-[#1d2a34] font-bold">
            50+
          </p>
        </div>
        <div className="lg:border-r-gray-400 lg:border-r pr-2 py-4 lg:border-r-0">
          <h4 className="text-xl text-[#039ddb] font-bold text-center">
            ❐ Happy Clients
          </h4>
          <p className="text-5xl mt-20 text-center text-[#1d2a34] font-bold">
            20+
          </p>
        </div>
        <div className="endToEnd border-r-gray-400 border-t-gray-400 border-t border-r pr-2 py-4">
          <h4 className="text-xl text-[#039ddb] font-bold text-center">
            ❐ End-to-End Solutions
          </h4>
          <p className="text-5xl mt-20 text-center text-[#1d2a34] font-bold">
            150+
          </p>
        </div>
        <div className="border-t-gray-400 border-t py-4">
          <h4 className="text-xl text-[#039ddb] font-bold text-center">
            ❐ Tickets Resolved
          </h4>
          <p className="text-5xl mt-20 text-center text-[#1d2a34] font-bold">
            350+
          </p>
        </div>
      </div>
    </div>
  );
};
export default CountersHome;
