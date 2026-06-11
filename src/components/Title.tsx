import "../styles/Title.css"
import btn5 from "../assets/vector5.png"
import btn6 from "../assets/vector6.png"
import btn7 from "../assets/vector7.png"
import btn8 from "../assets/vector8.png"
import btn9 from "../assets/vector9.png"
import btn10 from "../assets/vector10.png"

export default function Title (){
    return(
        <section className="section1">
            <div className="title1">
                <h3>Our Services </h3>
                <h1>High-impact services <br /> for your business</h1>
            </div>

            <div className="title-div">
                <div className="services">
                    <img src={btn5} alt="" />
                    <h1>Content Marketing </h1>
                    <p>Our team creates engaging and <br /> 
                       shareable content that resonates <br />
                       with your audience, drives organic <br />
                       traffic
                       </p>
                </div>
                <div>
                    <img src={btn6} alt="" />
                    <h1>Graphic Design </h1>
                    <p>Unlock the power of visual <br /> 
                       storytelling with our expert graphic <br /> 
                       design services tailored to elevate <br /> 
                       your brand and captivate.
                       </p>
                </div>
                <div>
                    <img src={btn7} alt="" />
                    <h1>Digital Marketing </h1>
                    <p>Elevate your brand's online presence <br /> 
                       with our data-driven digital <br /> 
                       marketing strategies. From SEO and <br /> 
                       content marketing
                       </p>
                </div>
                <div>
                    <img src={btn8} alt="" />
                    <h1>Web Design</h1>
                    <p>We specialize in creating visually <br /> 
                       stunning, user-friendly websites that <br /> 
                       align with your brand identity and <br /> 
                       deliver an exceptional.
                       </p>
                </div>
                <div>
                    <img src={btn9} alt="" />
                    <h1>IT Consulting</h1>
                    <p>IT consulting, or information <br /> 
                       technology consulting, refers to the <br /> 
                       practice of providing advisory <br /> 
                       and implementation services
                       </p>
                </div>
                <div>
                    <img src={btn10} alt="" />
                    <h1>Brand Identity </h1>
                    <p>It involves creating a unique and <br /> 
                       recognizable identity that sets the <br /> 
                       brand apart from competitors and <br /> 
                       resonates with the target audience.</p>
                </div>
            </div>
        </section>
    );
}