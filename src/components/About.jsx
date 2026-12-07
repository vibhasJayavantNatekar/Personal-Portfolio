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

          <p>
            Hi everyone! I'm <span className="name">Vibhas Natekar</span>,
            from Maharashtra, India. I'm a <span className="name">BCA Graduate</span>
            and <span className="name">Full Stack Developer</span> passionate
            about building modern, responsive, and scalable web applications.

            I specialize in the <span className="name">MERN Stack</span>,
            with hands-on experience in developing RESTful APIs,
            managing databases, and implementing secure authentication.

            I'm also exploring <span className="name">Generative AI</span>,
            including <span className="name">LLMs, RAG, and AI Agents</span>,
            to build intelligent applications that solve real-world problems.
          </p>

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