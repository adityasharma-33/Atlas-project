import { Link } from "react-router-dom"
function CounterInfo({item}){
  
    return(
        <>
        <div className="bg-gray-500/5 px-4 rounded-2xl w-[300px] ">
            
            {/* img  */}
            <div className=" w-25 h-25 sm:w-50 sm:h-60 mx-auto ">
                <img className="w-full h-full object-contain" src={item?.flags?.png} alt="" />
            </div>
            <div className="text-center">
                <p className="te4xt-xl font-semibold mb-2">{item?.name?.official}</p>
                <div> <span  className="text-base font-normal text-white mt-2">Population:</span> <span className="text-base font-medium text-gray-500">{item?.population}</span></div>
                <div><span className="text-base font-normal text-white mt-2">Region:</span> <span className="text-base font-medium text-gray-500">{item?.region}</span></div>
                <div> <span className="text-base font-normal text-white mt-2">Capital:</span> <span className="text-base font-medium text-gray-500">{item?.capital[0]}</span></div>
               <Link to={`/Countrypage/${item.name.official}`}>
               <button  className="px-4 mt-2 border-1 mb-2 active:bg-white/10 ">Read More </button></Link> 
            </div>
        </div>

        </>
    )
}
export default CounterInfo;