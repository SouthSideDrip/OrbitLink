import './Navbar.css'

import { useState, useContext } from 'react'

import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'

import {
    Alert,
    Snackbar,
    Button,
    Badge
} from '@mui/material'

import AuthModal from '../AuthModal/AuthModal'

import { AuthContext } from '../../context/AuthContext.js'
import { StoreContext } from '../../store/StoreContext.js'

function Navbar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const [isAuthOpen, setIsAuthOpen] = useState(false)

    const [logoutError, setLogoutError] = useState(false)

    const {
        user,
        profile,
        loading,
        logout,
        syncError,
        retrySync
    } = useContext(AuthContext)

    const {
        open,
        count
    } = useContext(StoreContext)

    const handleLogout = async () => {

        try {

            await logout()

            setIsMenuOpen(false)

        } catch {

            setLogoutError(true)
        }
    }

    const openPage = (page) => {

        setIsMenuOpen(false)

        open(page)
    }

    return (

        <>

            <header className="navbar">

                <div className="navbar-logo">

                    <span
                        className="planet-icon"
                        aria-hidden="true"
                    ></span>

                    <span>OrbitLink</span>

                </div>

                <nav
                    id="navbar-links"
                    className={`navbar-links ${isMenuOpen ? 'active' : ''}`}
                >

                    <a
                        href="#home"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Home
                    </a>

                    <a
                        href="#services"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Services
                    </a>

                    <a
                        href="#how-it-works"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        How it works
                    </a>

                    {user && profile && (

                        <button
                            className="navbar-account-link"
                            onClick={() => openPage('Orders')}
                        >
                            My Orders
                        </button>

                    )}

                    {user && profile && (

                        <button
                            className="navbar-account-link"
                            onClick={() => openPage('Questions')}
                        >
                            Q&A
                        </button>

                    )}

                    {profile?.role === 'ADMIN' && (

                        <button
                            className="navbar-account-link admin-link"
                            onClick={() => openPage('Add service')}
                        >
                            Admin
                        </button>

                    )}

                </nav>

                <div className="navbar-actions">

                    <button
                        className="cart-button"
                        aria-label="Shopping cart"
                        onClick={() => openPage('Cart')}
                    >

                        <Badge
                            badgeContent={count}
                            color="primary"
                        >

                            <ShoppingBagOutlinedIcon />

                        </Badge>

                    </button>

                    {user ? (

                        <button
                            className="signin-button"
                            onClick={handleLogout}
                            title={user.email}
                        >
                            Sign out
                        </button>

                    ) : (

                        <button
                            className="signin-button"
                            disabled={loading}
                            onClick={() => {
                                setIsMenuOpen(false)
                                setIsAuthOpen(true)
                            }}
                        >
                            {loading ? '...' : 'Sign in'}
                        </button>

                    )}

                    <button
                        className="menu-button"
                        onClick={() =>
                            setIsMenuOpen(!isMenuOpen)
                        }
                        aria-label={
                            isMenuOpen
                                ? 'Close menu'
                                : 'Open menu'
                        }
                        aria-expanded={isMenuOpen}
                        aria-controls="navbar-links"
                    >

                        {isMenuOpen
                            ? <CloseIcon />
                            : <MenuIcon />}

                    </button>

                </div>

            </header>

            {isAuthOpen && (

                <AuthModal
                    onClose={() => setIsAuthOpen(false)}
                />

            )}

            <Snackbar open={Boolean(syncError) && !logoutError}>

                <Alert
                    severity="warning"
                    action={
                        <Button
                            color="inherit"
                            onClick={retrySync}
                        >
                            Retry
                        </Button>
                    }
                >
                    {syncError}
                </Alert>

            </Snackbar>

            <Snackbar
                open={logoutError}
                autoHideDuration={5000}
                onClose={() => setLogoutError(false)}
            >

                <Alert severity="error">
                    Sign out failed. Please try again.
                </Alert>

            </Snackbar>

        </>

    )
}

export default Navbar