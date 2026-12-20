import { useState } from 'react'

import {
    Dialog,
    DialogTitle,
    DialogContent,
    TextField,
    Button,
    IconButton,
    Alert,
    CircularProgress
} from '@mui/material'

import { ThemeProvider, createTheme } from '@mui/material/styles'

import CloseIcon from '@mui/icons-material/Close'

import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail
} from 'firebase/auth'

import { auth } from '../../config/firebase'
import './AuthModal.css'

const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#78b9ff'
        },
        background: {
            paper: '#091525'
        }
    },

    typography: {
        fontFamily: 'Arial, sans-serif',
        button: {
            textTransform: 'none'
        }
    },

    shape: {
        borderRadius: 14
    }
})

function AuthModal({ onClose }) {

    const [mode, setMode] = useState('login')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const isRegister = mode === 'register'
    const isReset = mode === 'reset'

    const changeMode = (newMode) => {
        setMode(newMode)
        setError('')
        setSuccess('')
        setPassword('')
    }

    const handleSubmit = async (event) => {

        event.preventDefault()

        if (loading) return

        setLoading(true)
        setError('')
        setSuccess('')

        try {

            if (isReset) {

                await sendPasswordResetEmail(
                    auth,
                    email.trim()
                )

                setSuccess(
                    'If an account exists, check your inbox for a reset link.'
                )

                return
            }

            if (isRegister) {

                await createUserWithEmailAndPassword(
                    auth,
                    email.trim(),
                    password
                )

            } else {

                await signInWithEmailAndPassword(
                    auth,
                    email.trim(),
                    password
                )
            }

            onClose()

        } catch (err) {
            console.log("Firebase Error: ",err.code)

            switch (err.code) {

                case 'auth/invalid-credential':
                case 'auth/wrong-password':
                    setError('Incorrect email or password.')
                    break

                case 'auth/user-not-found':
                    if (isReset) {
                        setSuccess(
                            'If an account exists, check your inbox for a reset link.'
                        )
                    } else {
                        setError('Incorrect email or password.')
                    }
                    break

                case 'auth/email-already-in-use':
                    setError('This email is already registered.')
                    break

                case 'auth/weak-password':
                    setError('Password must contain at least 6 characters.')
                    break

                case 'auth/invalid-email':
                    setError('Please enter a valid email address.')
                    break

                case 'auth/too-many-requests':
                    setError('Too many attempts. Please try again later.')
                    break

                case 'auth/network-request-failed':
                    setError('Please check your internet connection.')
                    break

                default:
                    setError('Something went wrong. Please try again.')
            }

        } finally {
            setLoading(false)
        }
    }

    return (
        <ThemeProvider theme={darkTheme}>

            <Dialog
                open
                onClose={() => {
                    if (!loading) onClose()
                }}
                fullWidth
                maxWidth="xs"
                className="auth-modal"
                aria-labelledby="auth-title"
            >

                <IconButton
                    className="auth-close"
                    onClick={onClose}
                    disabled={loading}
                    aria-label="Close"
                >
                    <CloseIcon />
                </IconButton>

                <DialogTitle
                    id="auth-title"
                    className="auth-title"
                >
                    {isReset
                        ? 'Reset Password'
                        : isRegister
                            ? 'Create Account'
                            : 'Welcome Back'}
                </DialogTitle>

                <DialogContent>

                    <p className="auth-description">
                        {isReset
                            ? 'Enter your email to reset your password.'
                            : isRegister
                                ? 'Create your OrbitLink account.'
                                : 'Sign in to your OrbitLink account.'}
                    </p>

                    <form
                        className="auth-form"
                        onSubmit={handleSubmit}
                    >

                        <TextField
                            label="Email address"
                            type="email"
                            fullWidth
                            required
                            autoComplete="email"
                            value={email}
                            disabled={loading}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        {!isReset && (
                            <TextField
                                label="Password"
                                type="password"
                                fullWidth
                                required
                                disabled={loading}
                                autoComplete={
                                    isRegister
                                        ? 'new-password'
                                        : 'current-password'
                                }
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        )}

                        {error && (
                            <Alert severity="error">
                                {error}
                            </Alert>
                        )}

                        {success && (
                            <Alert severity="success">
                                {success}
                            </Alert>
                        )}

                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            disabled={loading}
                            className="auth-submit"
                        >
                            {loading ? (
                                <CircularProgress
                                    size={24}
                                    color="inherit"
                                />
                            ) : isReset ? (
                                'Send Reset Link'
                            ) : isRegister ? (
                                'Create Account'
                            ) : (
                                'Sign In'
                            )}
                        </Button>

                    </form>

                    <div className="auth-options">

                        {mode === 'login' && (
                            <Button
                                disabled={loading}
                                onClick={() => changeMode('reset')}
                            >
                                Forgot password?
                            </Button>
                        )}

                        <Button
                            disabled={loading}
                            onClick={() =>
                                changeMode(
                                    mode === 'login'
                                        ? 'register'
                                        : 'login'
                                )
                            }
                        >
                            {mode === 'login'
                                ? 'Create account'
                                : 'Back to sign in'}
                        </Button>

                    </div>

                </DialogContent>

            </Dialog>

        </ThemeProvider>
    )
}

export default AuthModal