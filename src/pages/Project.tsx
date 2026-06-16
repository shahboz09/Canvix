import Cards from "../components/Cards";
import Portfolio from "../components/Portfolio";
import MainLayout from "../layouts/MainLayout";

export default function project(){
    return(
        <MainLayout>
            <Portfolio/>
            <Cards/>
        </MainLayout>
    )
}