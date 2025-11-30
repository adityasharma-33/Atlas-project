import Card from "./Card";
import CounttryFacts from "./CountryData.json";
function About(){
    return(
       
         <>
     
 <div className="w-[80%] container mx-auto mt-20 mb-10">
    {/* heading part */}
<div>
<h2 className=" text-xl sm:text-3xl font-extrabold text-center ">Here are the Interesting Facts</h2>
<h2 className=" text-xl sm:text-3xl font-extrabold text-center ">we're proud of</h2>
</div>

{/* card section  */}
<div className="w-full flex gap-10 flex-wrap justify-center">
{
    CounttryFacts.map((data)=> <Card  key={data.id} Data={data}/>)
}
</div>

 </div>
      
                
        </>

       
    )
}
export default About;