import Navbar from "../components/Navbar";

import "../components/Footer"
import Footer from "../components/Footer";

interface Props {
    children: React.ReactNode;

}

export default function MainLayout ({ children}: Props){
    return(
        <>
            <Navbar />

            <main > 
                {children}
            </main>

            <Footer/>
        
        </>
    );
}