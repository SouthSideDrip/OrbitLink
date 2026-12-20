import './Footer.css'

import GitHubIcon from '@mui/icons-material/GitHub'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward'

function Footer() {

    return (

        <footer className="footer">

            <div className="footer-top">

                <div className="footer-brand">

                    <a href="#home" className="footer-logo">

                        <span
                            className="planet-icon"
                            aria-hidden="true"
                        ></span>

                        <span>OrbitLink</span>

                    </a>

                    <p>
                        Beyond Earth. Within Reach.
                    </p>

                </div>

                <nav className="footer-links">

                    <a href="#home">
                        Home
                    </a>

                    <a href="#services">
                        Services
                    </a>

                    <a href="#how-it-works">
                        How It Works
                    </a>

                </nav>

                <div className="footer-actions">

                    <a
                        href="https://github.com/SouthSideDrip/OrbitL-nk"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-icon"
                        aria-label="GitHub"
                    >
                        <GitHubIcon />
                    </a>

                    <a
                        href="#home"
                        className="footer-icon"
                        aria-label="Back to top"
                    >
                        <ArrowUpwardIcon />
                    </a>

                </div>

            </div>

            <div className="footer-bottom">

                <p>
                    © {new Date().getFullYear()} OrbitLink.
                    All rights reserved.
                </p>

                <span>
                    Satellite Services Platform
                </span>

            </div>

        </footer>
    )
}

export default Footer