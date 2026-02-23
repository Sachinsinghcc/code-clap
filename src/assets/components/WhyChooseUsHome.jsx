import Employee from "/employee.jpg";
import Employee2 from "/employee2.jpg";
import Employee3 from "/employee3.jpg";
import Employee4 from "/employee4.jpg";

const WhyChooseUsHome = () => {
  return (
    <div className="p-2">
      <div className="text-center mt-10">
        <h3 className="tracking-[0.5rem] primaryBlueFont font-semibold lg:text-3xl">
          Why Choose Us
        </h3>
        <p className="text-[#1d2a34] heroBigQuote text-5xl font-bold mt-10 lg:mb-20">
          The Expertise That Makes the Difference
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <img src={Employee} alt="Code&Clap" className="rounded" />
        <img src={Employee2} alt="Code&Clap" className="rounded" />
        <img src={Employee3} alt="Code&Clap" className="rounded" />
        <img src={Employee4} alt="Code&Clap" className="rounded" />
      </div>
      <p className="text-justify px-1 mt-2 text-lg">
        Our team brings deep SAP domain knowledge combined with real-world
        implementation experience. We don't just deliver solutions we design
        systems that are scalable, efficient, and built to evolve with your
        business. We understand business processes, clean-core principles, and
        cloud-ready architectures to ensure your SAP landscape stays agile and
        future-proof.
      </p>
    </div>
  );
};
export default WhyChooseUsHome;
