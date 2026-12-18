import './Navbar.css'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import { useState } from 'react'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'


function Navbar() {

    const [isMenuOpen,setIsMenuOpen] = useState(false)

  return (
    <header className="navbar">

        <div className='navbar-logo'>
            <span className='planet-icon' aria-hidden="true"></span>
          <span>OrbitLink</span>
        </div>

        <nav id='navbar-links'
             className={`navbar-links ${isMenuOpen ? 'active' : ''}`} >
            <a href="#home"onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#services" onClick={() => setIsMenuOpen(false)  }>Services</a>
            <a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>How it works</a>

        </nav>

        <div className='navbar-actions'>    


            <button className="cart-button" aria-label="Shopping cart">
                <ShoppingBagOutlinedIcon></ShoppingBagOutlinedIcon>

            </button>

            <button className='signin-button'>
                        Sign in
            </button>
            <button className='menu-button'
                    onClick={() => setIsMenuOpen (!isMenuOpen)}
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls='navbar-links'
                >
                    {isMenuOpen ? <CloseIcon/> : <MenuIcon />}
            </button>
        </div>

    </header>
  )
}

export default Navbar