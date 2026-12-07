import './Skillsets.css'
import { motion } from 'motion/react'

import {
    SiHtml5,
    SiCss3,
    SiJavascript,
    SiReact,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiOracle,
    SiCplusplus,
    SiGit,
    SiPostman,
    SiPhp,
    SiAndroidstudio,
    SiRender,
    SiXampp
} from 'react-icons/si'

import {
    DiJava,
    DiPython,
    DiVisualstudio
} from 'react-icons/di'

import {
    BiLogoChrome,
    BiLogoGithub,
    BiLogoNetlify,
    BiLogoVisualStudio
} from 'react-icons/bi'

const skillGroups = [
    {
        title: 'Frontend Development',
        skills: [
            { name: 'HTML5', icon: <SiHtml5 /> },
            { name: 'CSS3', icon: <SiCss3 /> },
            { name: 'JavaScript', icon: <SiJavascript /> },
            { name: 'React.js', icon: <SiReact /> }
        ]
    },
    {
        title: 'Backend & Database',
        skills: [
            { name: 'Node.js', icon: <SiNodedotjs /> },
            { name: 'Express.js', icon: <SiExpress /> },
            { name: 'MongoDB', icon: <SiMongodb /> },
            { name: 'Oracle DB', icon: <SiOracle /> }
        ]
    },
    {
        title: 'Programming Languages',
        skills: [
            { name: 'C / C++', icon: <SiCplusplus /> },
            { name: 'Java', icon: <DiJava /> },
            { name: 'Python', icon: <DiPython /> },
            { name: 'PHP', icon: <SiPhp /> }
        ]
    },
    {
        title: 'Generative AI',
        skills: [
            { name: 'Generative AI' },
            { name: 'LLMs' },
            { name: 'RAG' },
            { name: 'AI Integration' }
        ]
    }
]

const tools = [
    { name: 'VS Code', icon: <BiLogoVisualStudio /> },
    { name: 'Visual Studio', icon: <DiVisualstudio /> },
    { name: 'Git', icon: <SiGit /> },
    { name: 'GitHub', icon: <BiLogoGithub /> },
    { name: 'Postman', icon: <SiPostman /> },
    { name: 'Chrome', icon: <BiLogoChrome /> },
    { name: 'Netlify', icon: <BiLogoNetlify /> },
    { name: 'Render', icon: <SiRender /> },
    { name: 'XAMPP', icon: <SiXampp /> },
    { name: 'Android Studio', icon: <SiAndroidstudio /> }
]

const SkillSets = () => {
    return (
        <section className="skillsets-wrapper">

            <h1 className="skill-heading">
                My <span className="name">Skills</span>
            </h1>

            <div className="skill-groups">

                {skillGroups.map((group, index) => (
                    <motion.div
                        className="skill-group"
                        key={group.title}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <h2>{group.title}</h2>

                        <div className="skill-container">
                            {group.skills.map((skill) => (
                                <div className="skill-badge" key={skill.name}>
                                    {skill.icon && <span>{skill.icon}</span>}
                                    {skill.name}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}

            </div>

            <div className="tools">

                <h1 className="skill-heading">
                    Tools I <span className="name">Use</span>
                </h1>

                <div className="skill-container">
                    {tools.map((tool, index) => (
                        <motion.div
                            className="skill-badge"
                            key={tool.name}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                        >
                            <span>{tool.icon}</span>
                            {tool.name}
                        </motion.div>
                    ))}
                </div>

            </div>

        </section>
    )
}

export default SkillSets