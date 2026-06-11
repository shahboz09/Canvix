import MainLayout from "../layouts/MainLayout";
import Hero from "../components/Hero";
import Title from "../components/Title";
import Title2 from "../components/Title2";
import Showcase from "../components/Showcase";

export default function Home(){
    return (
        <MainLayout>
            <Hero/>
            <Title/>
            <Title2/>
            <Showcase/>
        </MainLayout>
    );
}