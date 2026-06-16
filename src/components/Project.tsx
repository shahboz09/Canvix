import "../styles/Project.css"
import vector18 from "../assets/vector18.png"
import vector19 from "../assets/vector19.png"
import vector20 from "../assets/vector20.png"
import vector21 from "../assets/vector21.png"
import vector22 from "../assets/vector22.png"
import vecto23 from "../assets/vector23.png"


export default function Project(){
    return(
        <section>
            <div className="photos">
                <div>
                    <img className="trio2" src={vector18} alt="" />
                    <img className="trio2" src={vector19} alt="" />
                    <img className="trio2" src={vector20} alt="" />
                </div>
                <div>
                    <h1>Recent Projects </h1>
                </div>
                <div className="trio">
                        <img className="trio " src={vector21} alt="" />
                        <img className="trio" src={vector22} alt="" />
                        <img className="trio" src={vecto23} alt="" />
                </div>
            </div>
        </section>
    )
}