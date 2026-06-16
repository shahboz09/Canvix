import "../styles/Footer.css"

export default function Footer (){ 
    return(
        <footer className="footer">

            <div className="footer-content">

                <div className="footer-brand">
                    <h3 className="footer-title"> Convix</h3>
                    <p className="footer-description">
                        We're a team of strategic creator and
                        digital innovator, united focus in our
                        pursuit of mastery and joyful.
                    </p>
                </div>


                <div className="footer-links">
                    <h4 className="footer-links-title">Pages</h4>
                    <a href="/">Home</a>
                    <a href="/about">About</a>
                    <a href="/contact   ">Contact Us</a>
                    <a href="/project">Portfolio</a>
                    <a href="/detail">Portfolio Single</a>
                    <a href="/library">Library</a>
                </div>


                <div className="footer-links">
                    <h4 className="footer-links-title">Utility Pages</h4>
                    <a href="#">Style Guide</a>
                    <a href="#">Instruction</a>
                    <a href="#">License</a>
                    <a href="#">Changelog</a>
                    <a href="#">Error 404</a>
                    <a href="#">Password Protected</a>
                </div>


                <div className="footer-social">
                    <h4 className="footer-social-title">Subscribe</h4>
                    <div className="subscribe">
                        <input type="text" placeholder="Enter your email here" />
                        <button>Subscribe</button>
                    </div>
                </div>

            </div>


            <div className="footer-bottom">

                <div>
                    <h4>Copyright by</h4>
                    <p>Designed by constica.com</p>
                </div>

                <div>
                    <h4>Contact Us</h4>
                    <p>+0 12 457 4578</p>
                </div>

                <div>
                    <h4>Address</h4>
                    <p>119 Tanglewood Lane Gulfport, MS 39503</p>
                </div>

                <div className="social-icons">
                    <span>f</span>
                    <span>◎</span>
                    <span>in</span>
                </div>

            </div>

        </footer>
    )
}