import './About.css'
import ProfileImg from '../assets/profile.png'
import SkillSets from './SkillSets'
import { motion } from 'motion/react'

const About = () => {
  return (
    <div id="about" className="about-wrapper">

      <div className="about-container">

        <motion.div
          className="my-self"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <h1 className="section-heading">
            Know Who <span className="name">I Am</span>
          </h1>

          <div className="about-description">
    <p>
        Hi, I'm <span className="name">Vibhas Natekar</span>,
        a BCA Graduate from Maharashtra, India, and a
        <span className="name"> Full Stack Developer</span>
        passionate about building modern and responsive web applications.
    </p>

    <p>
        I primarily work with the <span className="name">MERN Stack</span>,
        building RESTful APIs, working with databases, and implementing
        authentication systems.
    </p>

    <p>
        Currently, I'm exploring <span className="name">Generative AI</span>,
        including LLMs, RAG, and AI integration to understand how AI
        can make web applications more intelligent.
    </p>
</div>

        </motion.div>

        <motion.div
          className="profile-container"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src={ProfileImg}
            alt="Vibhas Natekar - Full Stack Developer"
            className="profile-avatar"
          />
        </motion.div>

      </div>

      <SkillSets />

    </div>
  )
}

export default About