import "../styles/OurMision.css"
import tick from "../assets/corect.svg"
import people from "../assets/colegs.png"
import work from "../assets/work.png"
import workers from "../assets/workers.png"

export default function OurMision(){
    return(
        <section className="mision">
            <div className="bothmision">
                <div className="words">
                    <h3>Our Mission</h3>
                    <h1>Boost your with <br /> your business.</h1>
                    <p>He moonlights difficult engrossed it, sportsmen. Interested has <br /> all Devonshire difficulty gay assistance joy.</p>
                    <div className="advantages">
                        <p><img src={tick} alt="" />Moonlight newspaper up its <br /> enjoyment</p>
                        <p><img src={tick} alt="" />Rooms oh fully taken by worse.</p>
                        <p><img src={tick} alt="" />She new course gets living.</p>
                        <p><img src={tick} alt="" />Perceived end certainly day.</p>
                        <p><img src={tick} alt="" />She new course gets living.</p>
                        <p><img src={tick} alt="" />Preference any astonished <br />unreserved Mrs.</p>
                    </div>
                </div>
                <div className="img">
                    <div className="people ">
                        <img src={people} alt="" />
                        <div className="numbers">
                            <div className="first">
                                <h1>10k</h1>
                                <p>Great conversations <br /> per month</p>
                            </div>
                            <div className="second">
                                <h1>95+</h1>
                                <p>Project <br /> Complete </p>
                            </div>
                        </div>
                        <img className="they" src={workers} alt="" />
                    </div>
                    <div className="workplace">
                        <img src={work} alt="" />
                    </div>
                </div>
            </div>
        </section>
    )
}