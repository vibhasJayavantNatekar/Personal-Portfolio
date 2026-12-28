import './FindMe.css'
import { PiLinkedinLogoFill } from 'react-icons/pi'
import { RxGithubLogo } from 'react-icons/rx'

const FindMe = () => {
    return (
        <div className="findme-wrapper">
            <h3 className="findme-heading">
                Find Me <span className="name">Online</span>
            </h3>

            <p className="findme-description">
                Feel free to connect with me.
            </p>

            <div className="social-links">
                <a
                    href="https://www.linkedin.com/in/vibhas-natekar-75a410232"
                    className="social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                >
                    <PiLinkedinLogoFill />
                </a>

                <a
                    href="https://github.com/vibhasJayavantNatekar"
                    className="social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                >
                    <RxGithubLogo />
                </a>
            </div>
        </div>
    )
}

export default FindMe