import  "../styles/Hero.css";
import btn from  "../assets/herobtn.png"
import btn1 from   "../assets/vector1.png"
import btn2 from   "../assets/vector2.png"
import btn3 from   "../assets/vector3.png"
import btn4 from   "../assets/vector4.png"
import woman from "../assets/woman.png"
export default function Hero() {
    return(
        <section className="hero">
            <div className="title">
                <h1>
                    Ready to take your 
                    <span> Business Growth</span> 
                         to the next level?
                </h1>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit- et ut <br />
                    massa libero egestas malesuada viverra gravida libero cursus <br />
                    nulla leo pulvinar.
                </p>
                <a href="/project" className="btn"> <p>Start your Free Trial</p></a>   
            </div>

            <div className="brands">
                <h2>Trusted by Leading Brands</h2>
                <img src={btn1} alt="" />
                <img src={btn2} alt="" />
                <img src={btn3} alt="" />
                <img src={btn4} alt="" />
            </div>

            <div className="woman">
                <img src={woman} alt="" />
            </div>
        </section>
    );
}

