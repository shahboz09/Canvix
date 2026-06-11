import "../styles/Showcase.css"
import vector12 from "../assets/vector12.png"
import vector13 from "../assets/vector13.png"
import vector14 from "../assets/vector14.png"
import vector15 from "../assets/vector15.png"
import showcasebtn from "../assets/showcasebtn.png"


export default function Showcase() {
    return(
        <section className="showcase">
            <div className="showcase-title">
                <h1>Recent Showcase</h1>
            </div>
            <div className="showcase-card">
                <div className="card1">
                    <img src={vector12} alt="" />
                    <h2>Web UI design</h2>
                    <p>Creative  UI design</p>
                </div>
                <div className="card2">
                     <button> <img src={showcasebtn} alt="" /> Start your Free Trial </button>
                    <img src={vector13} alt="" />
                    <h2>To design Digital Strategy</h2>
                    <p>Social Media Marketing</p>
                </div>
                <div className="card3">
                   
                    <img src={vector14} alt="" />
                    <h2>UI Design</h2>
                    <p>Creative Rebranding for logo</p>
                </div>
                <div className="card4">
                    <img src={vector15} alt="" />
                    <h2>UI Design</h2>
                    <p>Creative Rebranding for logo</p>
                </div>
            </div>
        </section>
    )
}