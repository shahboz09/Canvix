
import MainLayout from "../layouts/MainLayout";
import Hero_2 from "../components/Hero_2";
import Title3 from "../components/Title_3";
import OurMision from "../components/OurMision";
import OurTeam from "../components/OurTeam";
import Enough from "../components/Enough";

export default function AboutUs (){
    return(
        <MainLayout>
           <Hero_2/>
           <Title3/>
           <OurMision/>
           <OurTeam/>
           <Enough/>
        </MainLayout>
    );
}