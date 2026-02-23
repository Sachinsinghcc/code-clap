import { SiSap } from "react-icons/si";
import { FaCloudArrowUp } from "react-icons/fa6";
import { BiSolidCustomize } from "react-icons/bi";
import { MdOutlineSettingsSuggest } from "react-icons/md";
import { BsClockHistory } from "react-icons/bs";
import { GrOptimize } from "react-icons/gr";
import { MdCorporateFare } from "react-icons/md";
import { FaHourglassEnd } from "react-icons/fa6";
import MiniServiceCard from "./MiniServiceCard";

const ClientsHome = () => {
  const services = [
    { title: "SAP S/4HANA Expertise", Icon: SiSap },
    { title: "Cloud & Hybrid ERP Solutions", Icon: FaCloudArrowUp },
    { title: "Custom SAP Development", Icon: BiSolidCustomize },
    { title: "Clean Core Architecture", Icon: MdOutlineSettingsSuggest },
    { title: "Long-Term Scalability", Icon: BsClockHistory },
    { title: "Ongoing Support & Optimization", Icon: GrOptimize },
    { title: "Enterprise-Grade SAP Solutions", Icon: MdCorporateFare },
    { title: "End-to-End SAP Implementation", Icon: FaHourglassEnd },
  ];
  return (
    <div className="bg-[#f9f5f6]">
      <div className="pt-15 pb-5 px-0 mt-20 lg:px-4 ">
        <h3 className="tracking-[0.5rem] primaryBlueFont text-2xl text-center p-2">
          GLOBE WIDE CLIENTS
        </h3>
        <h1 className="text-center text-3xl font-bold">Available Services</h1>
        <div className="">
          <div className="grid grid-cols-2 gap-6 gap-y-12 mt-10 serviceBlock mb-20 px-4 lg:grid-cols-3">
            {services.map((service, index) => (
              <MiniServiceCard
                title={service.title}
                Icon={service.Icon}
                key={index}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default ClientsHome;
