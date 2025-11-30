import { useEffect, useState } from "react";
import CounterInfo from "./CountryInfo";

function Country(){
    const [CountryData, setCountryData] = useState([]);
    const [input,setInput] = useState("");
    const [modifyData,setmodifyData] = useState([]);
    useEffect(()=>{
        const url ="https://restcountries.com/v3.1";
        const Api = "/all?fields=name,population,region,capital,flags";
const FetchData = async()=>{
    const data = await fetch(url+Api);
    const response = await data.json();
    setCountryData(response);
    
}
FetchData();
    },[])

    
 function handleAsc() {
   
    const sortedData = [...CountryData].sort((a, b) =>
      a.name.official.localeCompare(b.name.official)
    );
    setCountryData(sortedData);
  }
function handleDesc(){
    const sortedData = [...CountryData].sort((a,b)=>
    b.name.official.localeCompare(a.name.official));
    setCountryData(sortedData);
}
function handleInp(e){
    let value = (e.target.value);
    setInput(value);
    let countries = CountryData.filter((country)=>country?.name?.official.toLowerCase().includes(value.toLowerCase()));
     setmodifyData(countries);
    
}


    return(
        <>
       <div  className="w-[80%] container mx-auto mt-20">
        {/* upper section  */}
        <div className="w-50 flex flex-col container mx-auto gap-4 sm:w-full sm:flex-row sm:gap-0 justify-around">

            <input onChange={(e)=>handleInp(e)} className=" px-2 py-1 border-2 rounded-xl " type="text" placeholder="Search" />
            <button onClick={handleAsc} className="px-10 py-1 border-1 rounded-xl">Asc</button>
            <button onClick={handleDesc} className="px-10 py-1 border-1 rounded-xl">Desc</button>
          
        </div>
        
<div className="w-full mt-10  flex flex-wrap gap-10 justify-center">
   {
   modifyData.length === 0 ? CountryData.map((item)=> <CounterInfo key={item?.name?.official}  item={item}/>)
   : modifyData.map((item) => (
          <CounterInfo key={item?.name?.official} item={item} />
        ))
   }
</div>

     </div>
      
        </>
    )
}
export default Country;

