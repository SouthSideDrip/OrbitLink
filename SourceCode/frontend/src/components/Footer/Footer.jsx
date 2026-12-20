import './Footer.css'
import GitHubIcon from '@mui/icons-material/GitHub'

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-top">

                <div className="footer-logo">
                    <span className="planet-icon" aria-hidden="true"></span>
                    <span>OrbitLink</span>
                </div>

                <nav className="footer-links">
                    <a href="#home">Home</a>
                    <a href="#services">Services</a>
                    <a href="#how-it-works">How It Works</a>
                </nav>

                <a
                    href="https://github.com/SouthSideDrip/OrbitL-nk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-github"
                    aria-label="OrbitLink GitHub repository"
                >
                    <GitHubIcon />
                </a>

            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} OrbitLink. All rights reserved.</p>
            </div>

        </footer>
    )
}

export default Footer