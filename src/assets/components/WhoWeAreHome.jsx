import Plant from "/plant.jpg";
import {
  FaAmericanSignLanguageInterpreting,
  FaAngleDoubleUp,
} from "react-icons/fa";
const WhoWeAreHome = () => {
  return (
    <div>
      <div className="relative flex flex-col  mt-10 gap-6 px-4 items-center md:grid md:grid-cols-2 md:items-start md:gap-0">
        <div className="order-1 md:order-2">
          <h2 className="tracking-[0.5rem] primaryBlueFont font-bold text-2xl">
            WHO WE ARE
          </h2>

          <p className="text-xl md:text-2xl heroBigQuote text-[#1d2a34] font-extrabold">
            WE UNDERSTAND WHAT YOU NEED, & WE FIT PERFECTLY.
          </p>
        </div>

        <img
          src={Plant}
          alt="Code&Clap"
          className="order-2 md:order-1 w-full md:w-[90%] rounded"
        />
        <p className="order-4 text-xl text-left md:col-span-4 lg:order-4 lg:col-span-1 lg:absolute lg:left-0 lg:col-start-2 lg:top-30 lg:text-sm">
          Our solutions are designed to streamline complex business processes
          while ensuring efficiency, scalability, and long-term reliability. We
          analyze your operational challenges and build structured systems that
          eliminate redundancies, improve visibility, and enhance
          decision-making across departments. By integrating intelligent
          automation and data-driven insights, we help organizations reduce
          manual effort, minimize errors, and accelerate performance. Our
          approach focuses not only on solving immediate challenges but also on
          building a flexible framework that adapts seamlessly to evolving
          market demands. As your business grows, our solutions scale with you —
          supporting expansion, digital transformation, and continuous
          innovation. We prioritize stability, security, and performance to
          create a dependable foundation that empowers your enterprise today and
          prepares it for tomorrow. With a future-ready architecture and a
          commitment to excellence, we ensure your technology investments
          deliver measurable value, operational clarity, and sustainable
          competitive advantage.
        </p>
        <div className="order-2  flex flex-col -ml-[50%]  gap-y-2 md:absolute md:col-start-2 md:col-end-3 md:top-30 md:left-0 md:ml-0 lg:order-4 lg:col-start-1 lg:col-end-4 lg:top-110 lg:flex-row lg:left-[30%] lg:gap-4">
          <div className="flex items-center gap-3">
            <FaAmericanSignLanguageInterpreting className="text-4xl primaryBlueFont" />
            <p className="text-sm font-bold">
              Flexible SAP solutions
              <br /> designed for future growth
            </p>
          </div>
          <div className="flex items-center gap-3">
            <FaAngleDoubleUp className="text-4xl primaryBlueFont" />
            <p className="text-sm font-bold">
              Optimzed patterns to
              <br /> handle sudden surprises too
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhoWeAreHome;
