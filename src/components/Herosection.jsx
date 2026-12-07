import './Herosection.css'
import Illustrate from '../assets/illustrate.png'
import { motion } from 'motion/react'

const Herosection = () => {
  return (
    <div className="hero-container">

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >

        <div className="heading-container">

          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Hello, Welcome to my portfolio
          </motion.p>

          <h1>
            I'm <span className="name">Vibhas Natekar</span>
          </h1>

          <h2 className="title">
            Full Stack Developer
          </h2>

          <p className="hero-description">
            Building modern web applications with MERN Stack
            and exploring the possibilities of Generative AI.
          </p>

        </div>

        <div className="btn-container">

          <button
            onClick={() =>
              document.getElementById("resume")?.scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            View Resume
          </button>

          <button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            Contact Me
          </button>

        </div>

      </motion.div>

      <motion.div
        className="hero-left"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >

        <motion.img
          src={Illustrate}
          alt="Developer illustration"
          className="dev-img"
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

      </motion.div>

    </div>
  )
}

export default Herosection
