'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { authService } from '@/services/authService'
import type { User } from '@/types/api'

interface AuthContextType {
    user: User | null
    token: string | null
    loading: boolean
    isAuthenticated: boolean
    login: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [token, setToken] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const storedToken = authService.getToken()
        const storedUser = authService.getCurrentUser()

        if (storedToken && storedUser) {
            setToken(storedToken)
            setUser(storedUser)
        }

        setLoading(false)
    }, [])

    const login = async (email: string, password: string) => {
        const data = await authService.login(email, password)
        setToken(data.token)
        setUser(data.user)
    }

    const logout = async () => {
        await authService.logout()
        setToken(null)
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{
            user,
            token,
            loading,
            isAuthenticated: !!token,
            login,
            logout,
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}
