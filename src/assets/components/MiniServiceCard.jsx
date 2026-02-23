import { SiSap } from "react-icons/si";

const MiniServiceCard = ({ title, Icon }) => {
  return (
    <div
      className="bg-[#ffffff] flex gap-6 items-center px-4 py-6 
    rounded hover:shadow-xl/20  hover:cursor-pointer primaryBlueFont"
    >
      <Icon className="text-6xl" />
      <span className="text-sm md:text-lg">{title}</span>
    </div>
  );
};
export default MiniServiceCard;
