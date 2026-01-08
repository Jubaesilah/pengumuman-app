import apiClient from '@/lib/apiClient'
import type { LoginResponse, User } from '@/types/api'

export const authService = {
    async login(email: string, password: string): Promise<{ user: User; token: string }> {
        const response = await apiClient.post<LoginResponse>('/login', {
            email,
            password,
        })

        const { token, user } = response.data.data

        // Store token and user in localStorage
        if (typeof window !== 'undefined') {
            localStorage.setItem('auth_token', token)
            localStorage.setItem('user', JSON.stringify(user))
        }

        return { user, token }
    },

    async logout(): Promise<void> {
        try {
            await apiClient.post('/logout')
        } catch (error) {
            console.error('Logout error:', error)
        } finally {
            if (typeof window !== 'undefined') {
                localStorage.removeItem('auth_token')
                localStorage.removeItem('user')
            }
        }
    },

    getCurrentUser(): User | null {
        if (typeof window === 'undefined') return null

        const userStr = localStorage.getItem('user')
        return userStr ? JSON.parse(userStr) : null
    },

    getToken(): string | null {
        if (typeof window === 'undefined') return null
        return localStorage.getItem('auth_token')
    },

    isAuthenticated(): boolean {
        return !!this.getToken()
    },
}
