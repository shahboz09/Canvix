import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import AboutUs from "../pages/AboutUs";
import ContactUs from "../pages/ContactUs";
import Project from "../pages/Project";
import Detail from "../pages/Detail"
import Library from "../pages/Library";

export default function App(){
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/about" element={<AboutUs/>} />
                <Route path="/contact" element={<ContactUs/>}/>
                <Route path="/project" element={<Project/>}/>
                <Route path="/detail" element= {<Detail/>}/>
                <Route path="/library" element={<Library/>}/>
            </Routes>
        </BrowserRouter>
    )
}