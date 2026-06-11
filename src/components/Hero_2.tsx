import man from "../assets/man.png"
import colegs from "../assets/comand.png"
import "../styles/Hero_2.css"

export default function Hero_2() {
    return(
    <section className="hero_2">
        <div className="title_10">
            <div className="title_11">
                <div className="div_1">
                    <h3>Pleasure and so read the was hope.</h3>
                    <h1>Ready to take <br />  <span>your business</span> <br /> to the next level?</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit- et ut <br /> massa libero egestas malesuada viverra gravida libero cursus <br /> nulla leo pulvinar.</p>
                    <img src={man} alt="" />
                </div>
                <div className="div_2">
                    <img src={colegs} alt="" />
                </div>
            </div>
        </div>
    </section>
    );
}

