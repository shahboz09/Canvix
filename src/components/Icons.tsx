import "../styles/Icons.css"
import vector24 from "../assets/vector24.png"

export default function Icons(){
    return(
        <section>
             <div className="icons-border">
                <div className="library-title">
                    <div className="lbr2">
                        <div>
                            <img src={vector24} alt="" />
                        </div>

                        <div>
                            <h1>The icons featured in this design are from iconstica.</h1>
                            <p>Access 600+ icons for free, or opt for the premium version with 2800+ icons.</p>
                        </div>
                    </div>

                    <div>
                        <a href="/contact">Download free here</a>
                    </div>
                </div>
            </div>
        </section>
    )
}