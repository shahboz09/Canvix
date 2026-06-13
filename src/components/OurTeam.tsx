import "../styles/OurTeam.css"
import easther from "../assets/easther.png"
import cameron from "../assets/cameron.png"
import liam from "../assets/liam.png"

export default function OurTeam (){
    return(
        <section>
            <div className="ourteam">
                <h1>Our Team</h1>
            </div>
            <div className="workers">
                <div className="easter">
                    <img src={easther} alt="" />
                </div>
                <div className="cameron">
                    <img src={cameron} alt="" />
                </div>
                <div className="liam">
                    <img src={liam} alt="" />
                </div>
            </div>
        </section>
    )
}