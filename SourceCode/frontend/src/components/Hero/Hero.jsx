import './Hero.css'
import NorthEastIcon from '@mui/icons-material/NorthEast'
import PlayCircleOutlinedIcon from '@mui/icons-material/PlayCircleOutlined'
import Starfield from '../Starfield/Starfield'
function Hero() {
    return (
        <section className="hero" id="home">

            <Starfield />

            <div className='hero-galaxy'>
                <img src="/images/galaxy.webp" alt="galaxy" />
            </div>

            <div className='hero-satellite'>
                <img src="/images/satellite.webp" alt="satellite" />
            </div>

            <div className='hero-content'>
                <h1>
                    Beyond Earth.
                    
                    <span>Within Reach.</span>
                </h1>
                <p>
                    Connect to your satellite with on-demand communication,
                    telemetry and ground station access.
                </p>


                 
            <div className='hero-actions'>
                <a href="#services" className='hero-primary'>
                    Explore Services
                    <NorthEastIcon fontSize="small"></NorthEastIcon>
                </a>
                <a href="#how-it-works" className='hero-secondary'>
                    How it works
                    <PlayCircleOutlinedIcon />
                </a>
            </div>



            </div>
           

        </section>
    )
}

export default Hero