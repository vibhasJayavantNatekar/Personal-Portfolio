import './Footer.css'
import { BiLogoGithub } from 'react-icons/bi'
import { RxLinkedinLogo } from 'react-icons/rx'
import { LuCopyright } from 'react-icons/lu'

const Footer = () => {
    return (
        <footer className="footer-wrapper">
            <div className="footer-container">
                <div className="footer-content">
                    <p className="footer-credit">
                        Designed and Developed by
                        <span> Vibhas Natekar</span>
                    </p>

                    <p className="footer-tagline">
                        Building ideas into digital experiences.
                    </p>
                </div>

                <div className="footer-right">
                    <div className="footer-socials">
                        <a
                            href="https://github.com/vibhasJayavantNatekar"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub Profile"
                        >
                            <BiLogoGithub />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/vibhas-natekar-75a410232/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn Profile"
                        >
                            <RxLinkedinLogo />
                        </a>
                    </div>

                    <p className="footer-copy">
                        <LuCopyright />
                        {new Date().getFullYear()} Vibhas Natekar
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer