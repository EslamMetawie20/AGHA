'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { authApi } from '@/lib/api'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'MEMBER' | 'COACH' | 'ADMIN'
  language: 'ar' | 'en' | 'de'
  theme: 'light' | 'dark'
  isActive: boolean
  emailVerified?: Date
  // Member specific fields
  height?: number
  weight?: number
  dateOfBirth?: Date
  gender?: 'MALE' | 'FEMALE' | 'OTHER'
  goal?: 'WEIGHT_LOSS' | 'MUSCLE_GAIN' | 'STRENGTH' | 'ENDURANCE' | 'GENERAL_FITNESS'
  experienceLevel?: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'
  availableDays?: string[]
  equipment?: 'NONE' | 'HOME_GYM' | 'FULL_GYM'
  preferredFoods?: string[]
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  register: (data: RegisterData) => Promise<void>
  googleLogin: (token: string) => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<void>
}

interface RegisterData {
  name: string
  email: string
  password: string
  role?: 'MEMBER' | 'COACH'
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('agha-access-token')
      if (token) {
        const userData = await authApi.me()
        setUser(userData)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      localStorage.removeItem('agha-access-token')
      localStorage.removeItem('agha-refresh-token')
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      const response = await authApi.login(email, password)
      localStorage.setItem('agha-access-token', response.accessToken)
      localStorage.setItem('agha-refresh-token', response.refreshToken)
      setUser(response.user)
    } catch (error) {
      console.error('Login failed:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (data: RegisterData) => {
    setIsLoading(true)
    try {
      const response = await authApi.register({
        ...data,
        role: data.role || 'MEMBER'
      })
      localStorage.setItem('agha-access-token', response.accessToken)
      localStorage.setItem('agha-refresh-token', response.refreshToken)
      setUser(response.user)
    } catch (error) {
      console.error('Registration failed:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const googleLogin = async (token: string) => {
    setIsLoading(true)
    try {
      const response = await authApi.googleLogin(token)
      localStorage.setItem('agha-access-token', response.accessToken)
      localStorage.setItem('agha-refresh-token', response.refreshToken)
      setUser(response.user)
    } catch (error) {
      console.error('Google login failed:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } catch (error) {
      console.error('Logout failed:', error)
    } finally {
      localStorage.removeItem('agha-access-token')
      localStorage.removeItem('agha-refresh-token')
      setUser(null)
    }
  }

  const updateProfile = async (data: Partial<User>) => {
    setIsLoading(true)
    try {
      const updatedUser = await authApi.updateProfile(data)
      setUser(updatedUser)
    } catch (error) {
      console.error('Profile update failed:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const value = {
    user,
    isLoading,
    login,
    logout,
    register,
    googleLogin,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}