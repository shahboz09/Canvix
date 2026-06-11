import "../styles/Footer.css"

export default function Footer (){
    return(
        <footer className="footer">
            <div className="footer-content">
                <h3 className="footer-title">Convix</h3>
                <p className="footer-description">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Soluta, cum?
                </p>

                <div className="footer-links">
                    <h4 className="footer-links-title">Quick Links</h4>
                    <a href="#">Home</a>
                    <a href="#">About</a>
                    <a href="#">Contact Us</a>
                </div>

                <div className="footer-social">
                    <h4 className="footer-social-title"> Follow Us</h4>
                
                    <input type="text" placeholder="Enter your email " />
                </div>
            </div>
        </footer>
    )
}