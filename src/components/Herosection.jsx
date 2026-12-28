import './Herosection.css'
import Illustrate from '../assets/illustrate.png'
import { motion } from 'motion/react'

const Herosection = () => {
    return (
        <section className="hero-container" id="home">

            <motion.div
                className="hero-right"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >

                <div className="heading-container">

                    <p className="hero-greeting">
                        <span className="greeting-line"></span>
                        Hello, I'm Vibhas
                    </p>

                    <h1>
                        Building Digital
                        <br />
                        Experiences with
                        <br />
                        <span className="name">Code & Creativity.</span>
                    </h1>

                    <h2 className="title">
                        Full Stack Developer
                    </h2>

                    <p className="hero-description">
                        I'm a BCA graduate passionate about building
                        modern web applications using the MERN stack.
                        Currently exploring Generative AI to create
                        smarter and more useful applications.
                    </p>

                </div>

                <div className="btn-container">

                    <a href="#projects" className="primary-btn">
                        Explore My Work <span>↗</span>
                    </a>

                    <a href="#contact" className="secondary-btn">
                        Let's Connect
                    </a>

                </div>

                <div className="hero-availability">
                    <span className="availability-dot"></span>
                    Open to opportunities
                </div>

            </motion.div>

            <motion.div
                className="hero-left"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.2 }}
            >

                <img
                    src={Illustrate}
                    alt="Illustration representing web development"
                    className="dev-img"
                />

            </motion.div>

        </section>
    )
}

export default Herosection