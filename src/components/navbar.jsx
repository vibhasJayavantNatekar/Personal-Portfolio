import { IoGitBranchSharp } from 'react-icons/io5'
import './navbar.css'

import { GoHome, GoProject } from 'react-icons/go'
import { BiUser } from 'react-icons/bi'
import { GrNotes } from 'react-icons/gr'
import { MdCancel, MdMenu } from 'react-icons/md'
import { useState } from 'react'

const Navbar = () => {
    const [ismenuopen, setismenuopen] = useState(false)

    const closeMenu = () => setismenuopen(false)

    return (
        <nav className="nav-container">

            <h2 className="logo">Vn.</h2>

            <button
                className="menu-icon"
                onClick={() => setismenuopen(true)}
                aria-label="Open navigation menu"
            >
                <MdMenu />
            </button>

            <ul className={ismenuopen ? 'side-bar' : 'nav-items'}>

                {ismenuopen && (
                    <button
                        className="cancel-icon"
                        onClick={closeMenu}
                        aria-label="Close navigation menu"
                    >
                        <MdCancel />
                    </button>
                )}

                <li>
                    <a href="#" onClick={closeMenu}>
                        <GoHome /> Home
                    </a>
                </li>

                <li>
                    <a href="#projects" onClick={closeMenu}>
                        <GoProject /> Projects
                    </a>
                </li>

                <li>
                    <a href="#about" onClick={closeMenu}>
                        <BiUser /> About me
                    </a>
                </li>

                <li>
                    <a href="#resume" onClick={closeMenu}>
                        <GrNotes /> Resume
                    </a>
                </li>

                <li>
                    <a
                        href="https://github.com/vibhasJayavantNatekar"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="git-btn"
                    >
                        <IoGitBranchSharp />
                        GitHub
                    </a>
                </li>

            </ul>
        </nav>
    )
}

export default Navbar