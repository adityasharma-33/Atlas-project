import footerData from "./FooterApi.json";
import { MdPlace } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { TbMailPlus } from "react-icons/tb";
function Footer(){
    const iconMap = {
  MdPlace: <MdPlace size={24}className="text-blue-500" />,
  IoCallSharp: <IoCallSharp size={24} className="text-blue-500" />,
  TbMailPlus: <TbMailPlus size={24} className="text-blue-500" />,
};
    return(
        <>
        <footer className=" sm:min-w-full">
            <div className=" flex flex-col items-center gap-4 sm:gap-0 sm:flex-row sm:justify-around bg-gray-700/20 px-2 py-4 mt-10">
                {
                    footerData.map((item)=>(
                        <div className="flex flex-col items-center gap-2 sm:4 sm:flex-row" key={item?.title}>
                         <div>{iconMap[item?.icon]}</div>
                            {/* second div */}
                            <div className="text-center sm:text-start">
                                <p className="text-xs sm:text-base font-normal">{item?.title}</p>
                                <p className="text-xs font-light sm:text-base sm:font-normal">{item?.details}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </footer>
        </>
    )
}
export default Footer;