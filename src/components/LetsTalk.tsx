import "../styles/LetsTalk.css"
import email from "../assets/email.png"
import call from "../assets/call.png"
import find from "../assets/find.png"
import instagram from "../assets/instagram.png"
import facebook from "../assets/facebook.png"
import insta from "../assets/insta.png"

export default function LetsTalk(){
    return(
        <section className="lets-section">

            <div className="left-side">

                <div className="talk">
                    <h1>Let's talk</h1>
                    <p>
                    We collaborate with thousands of creators,<br/>
                    entrepreneurs and complete legends.
                    </p>
                </div>

                <div className="contacts">
                    <img src={email} alt="" />
                    <img src={call} alt="" />
                    <img src={find} alt="" />
                </div>

                <div className="sites">
                    <img src={facebook} alt="" />
                    <img src={instagram} alt="" />
                    <img src={insta} alt="" />
                </div>

            </div>


            <div className="information">

                <div className="row">
                    <div>
                        <span>First name</span>
                        <input/>
                    </div>

                    <div>
                        <span>Last name</span>
                        <input/>
                    </div>
                </div>


                <div className="row">
                    <div>
                        <span>Email</span>
                        <input/>
                    </div>

                    <div>
                        <span>Phone</span>
                        <input/>
                    </div>
                </div>


                <div className="message">
                    <span>Message</span>
                    <input/>
                </div>


                <button>Submit Now</button>

            </div>
            <div className="location ">
                <iframe className="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23977.76492979246!2d69.29448959999999!3d41.304064000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38aef52bd90994a1%3A0xf83004e309444ac3!2sTraumatology%20And%20Orthopedy%20Scientific%20Institute!5e0!3m2!1sen!2s!4v1781348574923!5m2!1sen!2s" width="600" height="450" loading="lazy"></iframe>
            </div>

        </section>
    )
}