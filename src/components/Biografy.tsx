import "../styles/Biografy.css"
import astranaut from "../assets/astranaut.png"

export default function Biografy(){
    return(
        <section className="moon">
            <div className="astranaut">
                <img src={astranaut} alt="" />
            </div>
            <div className="info10">
                <div className="category">
                    <h3>Category : </h3>
                    <p>Cloud solution</p>
                </div>
                <div className="client">
                    <h3>Client</h3>
                    <p>BrightMedia Solutions  </p>
                </div>
                <div className="date">
                    <h3>Date :</h3>
                    <p>August 23, 2023</p>
                </div>
                <div className="location">
                    <h3>Locatio :</h3>
                    <p>489 Depot Road Midland </p>
                </div>
            </div>
        </section>
    )
}