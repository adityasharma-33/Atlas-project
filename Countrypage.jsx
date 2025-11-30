import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Countrypage(){
    const [Data,setData] = useState([]);
    let {id} = useParams();
    
    useEffect(()=>{
         const fetchData = async()=>{
            const response = await fetch(`https://restcountries.com/v3.1/name/${id}?fields=name,population,region,capital,flags`);
            const data = await response.json();
            setData(data);
            console.log(data);
         }
         fetchData();
    },[id]);
    return(
        <>
        <div className="  w-[80%] min-h-[30vw]  bg-gray-500/5 rounded-2xl flex  justify-around container mx-auto mt-20 items-center px-4">
        {/* image div */}
        <div className="mt-10 mb-10">
            <img className="w-[50%] sm:w-[100%] sm:h-[100%]" src={Data[0]?.flags?.png} alt="flag" />
        </div>
        {/* second div */}
        <div className="flex flex-col gap-2  sm:gap-5">
            <h2 className="text-xl sm:text-2xl font-semibold">{Data[0]?.name?.common}</h2>
            <div>
                <span className=" text-xs font-light sm:text-base  text-white/25">Native Name : </span>
                <span className=" text-xs font-medium sm:text-base  text-white">{ Data[0]?.name?.nativeName?.eng.common}</span>
            </div>
            <div>
                <span className=" text-xs font-light sm:text-base  text-white/25" >Region : </span>
                <span className=" text-xs font-medium sm:text-base  text-white">{Data[0]?.region}</span>
            </div>
            <div>
                <span className=" text-xs font-light sm:text-base  text-white/25" >Capital : </span>
                <span className=" text-xs font-medium sm:text-base  text-white">{Data[0]?.capital[0]}</span>
            </div>
            <div>
                <span className=" text-xs font-light sm:text-base  text-white/25"  >Population : </span>
                <span className=" text-xs font-medium sm:text-base  text-white">{Data[0]?.population}</span>
            </div>

        </div>

        </div>
        </>
    )
}
 export default Countrypage;

