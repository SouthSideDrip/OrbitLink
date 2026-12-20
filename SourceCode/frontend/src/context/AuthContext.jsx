import { useState, useEffect } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../config/firebase'
import { AuthContext } from './AuthContext.js'

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null)
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [syncError, setSyncError] = useState(null)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {

        let active = true
        let controller

        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {

            if (!active) return

            controller?.abort()
            controller = new AbortController()

            const currentController = controller

            setUser(currentUser)
            setProfile(null)
            setSyncError(null)

            if (!currentUser) {
                setLoading(false)
                return
            }

            setLoading(true)

            const timer = setTimeout(() => {
                currentController.abort()
            }, 12000)

            try {
                const token = await currentUser.getIdToken()

                const response = await fetch(
                    'http://localhost:8080/api/users/sync',
                    {
                        method: 'POST',
                        headers: {
                            Authorization: `Bearer ${token}`
                        },
                        signal: currentController.signal
                    }
                )

                if (!response.ok) {
                    throw new Error('User synchronization failed')
                }

                const data = await response.json()

                if (active && controller === currentController) {
                    setProfile(data)
                }

            } catch (error) {

                if (active && controller === currentController) {
                    console.error(error.message)
                    setSyncError('Could not load your OrbitLink profile.')
                }

            } finally {

                clearTimeout(timer)

                if (active && controller === currentController) {
                    setLoading(false)
                }
            }
        })

        return () => {
            active = false
            controller?.abort()
            unsubscribe()
        }

    }, [attempt])

    const logout = async () => {
        await signOut(auth)
    }

    const retrySync = () => {
        setAttempt(previous => previous + 1)
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                profile,
                loading,
                logout,
                syncError,
                retrySync
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}