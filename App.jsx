import Home from "./Pages/Home";
import About from "./Pages/About";
import Country from "./Pages/Country";
import Contact from "./Pages/Contact";
import Outlate from "./Pages/Outlate";
import ErrorPage from "./Pages/ErrorPage";
import Countrypage from "./Pages/Countrypage";
import { BrowserRouter,Routes,Route } from "react-router-dom";
function App(){
  return(
    <>
   <BrowserRouter>
   <Routes>
    <Route element={<Outlate/>}>
  <Route path="/" element={<Home/>}></Route>
    <Route path="/About" element={<About/>}></Route>
    <Route path="/Contact" element={<Contact/>}></Route>
    <Route path="/Country" element={<Country/>}></Route>
    <Route path="/Countrypage/:id" element={<Countrypage/>}></Route>
     <Route path="*" element={<ErrorPage/>}></Route>
    </Route>
   </Routes>
   </BrowserRouter>
    </>
  )
}
export default App;