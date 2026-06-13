import "../styles/Navbar.css"

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="navabr-logo">Convix</div>

            <ul className="ul">
                <li> <a href="/"> Home </a> </li>
                <li> <a href="about">About</a> </li>
                <li> <a href="/contact">Contact Us</a> </li>
            </ul>

            <button>Get In Touch</button>
        </nav>
    );
}