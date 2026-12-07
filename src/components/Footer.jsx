import './Footer.css'
import { BiLogoGithub } from 'react-icons/bi'
import { RxLinkedinLogo } from 'react-icons/rx'
import { LuCopyright } from 'react-icons/lu'

const Footer = () => {
    return (
        <footer className="footer-wrapper">

            <div className="footer-container">

                <p className="footer-credit">
                    Designed and Developed by
                    <span> Vibhas Natekar</span>
                </p>

                <p className="copy">
                    <LuCopyright />
                    2026 Vibhas Natekar
                </p>

                <div className="social-icons">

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

            </div>

        </footer>
    )
}

export default Footer