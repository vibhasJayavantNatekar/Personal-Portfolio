import './Projects.css'
import { motion } from 'motion/react'

import Inventory from '../assets/inventory-app.png'
import Natural from '../assets/natural_icecream.png'
import FinPilot from '../assets/FinPilot.png'

const projects = [
    {
        title: 'FinPilot - Personal Finance Management System',
        image: FinPilot,
        description:
            'A MERN-based personal finance platform enabling users to manage expenses, track investments, analyse spending patterns, and gain financial insights. Integrates Google Gemini API to provide conversational financial assistance using application data.',
        technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API'],
        github: 'https://github.com/vibhasJayavantNatekar/Personal-Finance-Intelligence.git',
        live: 'https://personal-finance-intelligence-frontend.onrender.com/'
    },
    {
        title: 'Inventory Management System',
        image: Inventory,
        description:
            'A MERN-based inventory system enabling CRUD operations, authentication, role-based access, and management of products, categories, suppliers, and users.',
        technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
        github: 'https://github.com/vibhasJayavantNatekar/Inventory-App.git',
        live: 'https://superb-nougat-77e6bc.netlify.app/'
    },
    {
        title: 'Natural Ice Cream Website Clone',
        image: Natural,
        description:
            'A responsive Natural Ice Cream website clone built using HTML, CSS, and Bootstrap, featuring product sections, smooth navigation, and a modern brand-inspired layout.',
        technologies: ['HTML5', 'CSS3', 'Bootstrap'],
        github: 'https://github.com/vibhasJayavantNatekar/Naturals-Ice-Cream-Website-Clone.git',
        live: 'https://naturalicecreamclonevibhas.netlify.app/'
    }
]

const Projects = () => {
    return (
        <section id="projects" className="project-wrapper">

            <div className="project-header">
                

                <span className="project-label">WHAT I'VE BUILT</span>
<h1 className="section-heading">My Recent <span className="name">Work</span></h1>

               

                <p className="project-subtitle">
                    A selection of projects I've built while exploring
                    web development and solving practical problems.
                </p>
            </div>

            <div className="project-container">

                {projects.map((project, index) => (
                    <motion.article
                        className="project-card"
                        key={project.title}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.12 }}
                    >

                        <div className="img-container">
                            <img
                                src={project.image}
                                alt={`${project.title} screenshot`}
                            />
                        </div>

                        <div className="project-content">

                            <h2 className="project-title">
                                {project.title}
                            </h2>

                            <p className="project-description">
                                {project.description}
                            </p>

                            <div className="tech-stack">
                                {project.technologies.map((tech) => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>

                            <div className="project-actions">

                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link"
                                >
                                    GitHub ↗
                                </a>

                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link live-link"
                                >
                                    Live Demo ↗
                                </a>

                            </div>

                        </div>

                    </motion.article>
                ))}

            </div>

        </section>
    )
}

export default Projects