import "../styles/Title2.css"
import img from "../assets/vector11.png"
import titlebtn from "../assets/title2btn.png"

export default function Title2(){
    return(
        <section className="title2">
            <div className="title-img">
                <img src={img} alt="" />
            </div>
            <div className="title3">
                <h3>About us </h3>
                <h1>The core mission <br /> 
                    behind all our <br />
                    work
                </h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit metus <br />
                   ut tortor purus tincidunt sed lectus ut eros, turpis tincidunt id.
                </p>
                <div className="results">
                    <div>
                        <h2 className="h2-1">
                        330+
                    </h2>
                    <p>Companies helped</p>
                    </div>
                    <div>
                        <h2 className="h2-2"> 
                        230+
                    </h2>
                    <p>Revenue generated</p>
                    </div>
                </div>
                <button> <img src={titlebtn} alt="" /> Start your Free Trial </button>
            </div>
        </section>
    )
}