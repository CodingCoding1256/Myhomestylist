"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { User, SubscriptionTier } from "@/lib/types"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, name: string) => Promise<void>
  signOut: () => void
  updateSubscription: (tier: SubscriptionTier) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session in localStorage
    const storedUser = localStorage.getItem("mhs_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const signIn = async (email: string, password: string) => {
    // Mock authentication - replace with real auth later
    const mockUser: User = {
      id: "1",
      email,
      name: email.split("@")[0],
      subscriptionTier: "free",
      createdAt: new Date(),
    }
    setUser(mockUser)
    localStorage.setItem("mhs_user", JSON.stringify(mockUser))
  }

  const signUp = async (email: string, password: string, name: string) => {
    // Mock registration - replace with real auth later
    const mockUser: User = {
      id: Date.now().toString(),
      email,
      name,
      subscriptionTier: "free",
      createdAt: new Date(),
    }
    setUser(mockUser)
    localStorage.setItem("mhs_user", JSON.stringify(mockUser))
  }

  const signOut = () => {
    setUser(null)
    localStorage.removeItem("mhs_user")
  }

  const updateSubscription = (tier: SubscriptionTier) => {
    if (user) {
      const updatedUser = { ...user, subscriptionTier: tier }
      setUser(updatedUser)
      localStorage.setItem("mhs_user", JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, updateSubscription }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
