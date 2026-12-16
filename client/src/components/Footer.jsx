import { FaFacebook,FaInstagram  } from "react-icons/fa";
const Footer=()=>{
    return(
        <footer className="app-footer">
            <div className="footer-links">
                <a href="#contact">Contact Us</a>
                <a href="#careers">Careers</a>
            </div>
            <div className="footer-social">
                <a href="#facebook" title="Facebook"><FaFacebook /></a>
                <a href="https://www.instagram.com/" title="Instagram"><FaInstagram /></a>
            </div>
            <div className="footer-copy">Copyrights to UTAS@{new Date().getFullYear()}</div>
        </footer>
    )
}
export default Footer;