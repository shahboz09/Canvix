import "../styles/Cards.css"
import card12 from "../assets/vector12.png"
import card13 from "../assets/vector13.png"
import card14 from "../assets/vector14.png"
import card15 from "../assets/vector15.png"
import card16 from "../assets/vector16.png"
import card17 from "../assets/vector17.png"
import Enough from "./Enough"

export default function Cards(){
    return(
        <section>
            <div className="sixcards">
                <a href="/detail"><img src={card12} alt="" /> <h1>Web UI design</h1> <p>Creative  UI design</p> </a>
                <a href="/detail"><img src={card13} alt="" /> <h1>To design Digital Strategy</h1> <p>Social Media Marketing</p> </a>
                <a href="/detail"><img src={card14} alt="" /> <h1>Graphic design </h1> <p>Graphic design </p> </a>
                <a href="/detail"><img src={card15} alt="" /> <h1>UI Design</h1> <p>Creative Rebranding for logo</p> </a>
                <a href="/detail"><img src={card16} alt="" /> <h1>Graphic design </h1> <p>Graphic design </p> </a>
                <a href="/detail"><img src={card17} alt="" /> <h1>UI Design</h1> <p>Creative Rebranding for logo</p> </a>
            </div>
            <Enough/>
        </section>
    )
}