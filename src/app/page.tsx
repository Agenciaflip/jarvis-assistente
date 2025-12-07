'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/store/useAuth'
import LoginPage from '@/components/Auth/LoginPage'
import MainDashboard from '@/components/Dashboard/MainDashboard'

export default function Home() {
  const { isAuthenticated } = useAuth()
  const [mounted, setMounted] = useState(false)

  // Evita hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return isAuthenticated ? <MainDashboard /> : <LoginPage />
}
