const AddressHome = () => {
  return (
    <div className="bg-[#f9f5f6]">
      <div className="pt-5 pb-15 px-4 grid grid-cols-2 lg:pt-20">
        <div className="HeadOffice border-r-gray-400 border-r">
          <h3 className="primaryBlueFont text-center mb-10 text-2xl lg:mb-15">
            Head Office
          </h3>
          <p className="text-left pr-2 text-sm font-bold lg:text-xl lg:px-35">
            Code&Clap Global Services Pvt. Ltd. #111, Balaji Meadows, 6th Cross,
            Akshaya Nagar, Yelenahalli Main Road, Bengaluru - 560068, Karnataka
            <br />
            Phone: +91 9908 199 626
          </p>
        </div>
        <div className="BranchOffice">
          <h3 className="primaryBlueFont text-center mb-10 text-2xl lg:mb-15">
            Branch Office
          </h3>
          <p className="text-left pl-2 text-sm font-bold lg:text-xl lg:px-35">
            Code&Clap Global Services Pvt. Ltd. #16-618, Mahatma Gandhi Road,
            Sri Ram Nagar Colony, Srikalahasti - 517644, Andhra Pradesh. <br />
            Phone: +91 9908 199 626
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddressHome;
