import Biografy from "../components/Biografy";
import Biografy2 from "../components/Biografy2";
import Project from "../components/Project";
import MainLayout from "../layouts/MainLayout";

export default function Detail (){
    return(
        <MainLayout>
            <Biografy/>
            <Biografy2/>
            <Project/>
        </MainLayout>
    )
}