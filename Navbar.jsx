import { Link } from "react-router-dom"

Link
function Navbar(){
    return(
        <>
        <div className="  sm:w-full bg-gray-900 flex justify-between text-white px-4 py-8 items-center sm:justify-around ">
            {/* Title  */}
            <div>
                <p className="text-base font-semibold sm:text-2xl">WorldAtlas</p>
            </div>
            {/* Nav components  */}
            <div>
                <ul className="flex gap-4 text-xs font-semibold sm:font-medium sm:text-base sm:gap-10">
                   
                <Link to={'/'}>
                <li>Home</li> 
                </Link>
                    
                     <Link to={'/About'}>
                     <li>About</li>
                     </Link>
                    <Link to={'/Country'}>
                    <li>Country</li>
                    </Link>
                    <Link to={"/Contact"}>
                     <li>Contact</li>
                     </Link>
                   
                </ul>
            </div>

        </div>
        </>

    )
}


export default Navbar