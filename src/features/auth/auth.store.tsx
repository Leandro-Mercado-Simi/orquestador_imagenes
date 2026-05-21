import { createContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import type { AuthContextType, User } from '../../entities/user/user.types'
import { mockLogin } from '../../entities/mocks/authMock'

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | null>(null)

const TOKEN_KEY = 'auth_token'
const USER_KEY = 'auth_user'

const persistSession = (token: string, user: User) => {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
}

const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
}

const readSession = (): { token: string; user: User } | null => {
    const token = localStorage.getItem(TOKEN_KEY)
    const raw = localStorage.getItem(USER_KEY)
    if (!token || !raw) return null
    try {
        return { token, user: JSON.parse(raw) as User }
    } catch {
        return null
    }
}


const USE_MOCK = import.meta.env.VITE_USE_MOCK_AUTH === 'true'


export const AuthProvider = ({ children }: { children: ReactNode }) => {

    const [user, setUser] = useState<User | null>(null)
    const [token, setToken] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const session = readSession()
        if (session) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setToken(session.token)
            setUser(session.user)
        }
        setIsLoading(false)
    }, [])

    const login = useCallback(async (email: string, password: string) => {
        const data = USE_MOCK
            ? await mockLogin(email, password)
            : await realLogin(email, password)

        persistSession(data.token, data.user)
        setToken(data.token)
        setUser(data.user)
    }, [])

    const logout = useCallback(() => {
        clearSession()
        setToken(null)
        setUser(null)
    }, [])

    return (
        <AuthContext.Provider value={{
            user,
            token,
            isAuthenticated: !!token,
            isLoading,
            login,
            logout,
        }}>
            {children}
        </AuthContext.Provider>
    )
}

const realLogin = async (email: string, password: string) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    })

    if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data?.message ?? 'Credenciales inválidas')
    }

    return res.json() as Promise<{ token: string; user: User }>
}

export default { AuthProvider }