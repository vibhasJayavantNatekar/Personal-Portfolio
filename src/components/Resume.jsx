import './Resume.css'
import Resumepdf from '../assets/Vibhas_Natekar_Resume.pdf'
import Resumeimg from '../assets/Vibhas_Natekar_Resume.jpg'
import { motion } from 'motion/react'

const Resume = () => {
    return (
        <section id="resume" className="resume-wrapper">
            <div className="resume-header">
                <h2 className="section-heading">
                    My <span className="name">Resume</span>
                </h2>
                <p className="resume-subtitle">
                    Explore my skills, experience, education, and technical background.
                </p>
            </div>

            <motion.div
                className="resume-container"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}  
            >
                <div className="resume-preview">
                    <img
                        src={Resumeimg}
                        alt="Resume preview of Vibhas Natekar"
                        className="resume-img"
                    />
                </div>

                <a
                    href={Resumepdf}
                    download="Vibhas_Natekar_Resume.pdf"
                    className="download-btn"
                >
                    Download Resume <span>↓</span>
                </a>
            </motion.div>
        </section>
    )
}

export default Resume