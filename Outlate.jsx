import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
function Outlate(){
    return(
        <>
        <div className="relative">
       <Navbar/>
        <Outlet /> 
        <Footer/>
        </div>
        
        </>
    )
}
export default Outlate;
