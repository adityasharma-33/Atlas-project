import { FaLongArrowAltRight } from "react-icons/fa";
function Hero(){
    return(
<>
<div className="container mx-auto">
<div className="w-full flex flex-wrap justify-center mt-20 gap-10 items-center">
{/* first div  */}
<div className="w-[40%]">
    {/* child1 */}
    <div>
        <p className="text-base font-bold text-center sm:text-3xl md:font-bold">Explore the World,One Counter at a time</p>
    </div>
    {/* child2 */}
    <div className="mt-5">
        <p className="text-base font-medium text-center">Discover the history.and beauty of every nation. Sort search and filter through countries to find the detail of your need</p>
    </div>
    <div className="mt-5">
        <button className="border-1 border-white px-4 py-2 rounded-xl active:bg-white/40 flex items-center gap-4">
            Start  Exploring <FaLongArrowAltRight />
        </button>
    </div>
</div>
{/* second div  */}
<div className="w-full sm:w-[55%]">
    <img className="object-contain" src="/images/world.png" alt="world_img" />
</div>
</div>
</div>

</>
    )
}
export default Hero