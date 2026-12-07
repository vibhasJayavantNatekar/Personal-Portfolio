
import './Projects.css'
import Inventory from '../assets/inventory-app.png'
import Natural from '../assets/natural_icecream.png'
import FinPilot from '../assets/FinPilot.png'
const Projects = () => {
  return (
    <>
      <div id='projects' className="project-wrapper">
        <h1 className='section-heading'>My Recent <span className='name'>Work</span></h1>
        <p>Here's few <span className="name">Projects</span> I've Worked recently.</p>

        <div className="project-container">

          <div className="project-card">
            <div className="img-container">   <img src={FinPilot} alt="" height={200} width={300} /> </div>
            <p className="title"> FinPilot - Personal Finance Management System </p>
            <p>A MERN-based personal finance platform enabling users to manage expenses, track investments, analyse spending patterns, and gain financial insights. Integrates Google Gemini API, LLMs, RAG, and AI Agents to deliver conversational, data-driven financial assistance using application data.</p>

            <div className="tect-stack">
              <p>React</p> <p>Node Js</p> <p>Express</p> <p>Mongodb</p> <p>Google Gemini API</p> <p>RAG</p>

            </div>
            <div className="btn-container project-btn-container">
              <button onClick={() =>
                window.open("https://github.com/vibhasJayavantNatekar/Personal-Finance-Intelligence.git", "_blank")
              } >GitHub</button>
              <button onClick={() =>
                window.open("https://personal-finance-intelligence-frontend.onrender.com/", "_blank")
              } >Live</button>
            </div>

          </div>

          <div className="project-card">
            <div className="img-container">   <img src={Inventory} alt="" height={200} width={300} /> </div>
            <p className="title">Inventory App</p>
            <p>A MERN-based inventory system enabling CRUD operations, authentication, role-based access, and responsive management of products, categories, suppliers, and users, ensuring simple, scalable, and efficient inventory control.</p>

            <div className="tect-stack">
              <p>React</p> <p>Node Js</p> <p>Express</p> <p>Mongodb</p>

            </div>
            <div className="btn-container">
              <button onClick={() =>
                window.open("https://github.com/vibhasJayavantNatekar/Inventory-App.git", "_blank")
              } >GitHub</button>
              <button onClick={() =>
                window.open("https://superb-nougat-77e6bc.netlify.app/", "_blank")
              } >Live</button>
            </div>

          </div>



          <div className="project-card">
            <div className="img-container">   <img src={Natural} alt="" height={200} width={300} /> </div>
            <p className="title">Natural Ice-Cream Website - Clone</p>
            <p>A responsive Natural Ice Cream website clone built using HTML, CSS, and Bootstrap, featuring clean UI, product sections, smooth navigation, and a modern, brand-inspired layout for a visually appealing and extraordinarily delightful user experience.</p>

            <div className="tect-stack">
              <p>Html</p> <p>Css</p> <p>Bootstrap</p>

            </div>
            <div className="btn-container">
              <button onClick={() =>
                window.open("https://github.com/vibhasJayavantNatekar/Naturals-Ice-Cream-Website-Clone.git", "_blank")
              }  >GitHub</button>
              <button onClick={() =>
                window.open("https://naturalicecreamclonevibhas.netlify.app/", "_blank")
              } >Live</button>
            </div>

          </div>

        </div>

      </div>
    </>
  )
}

export default Projects  