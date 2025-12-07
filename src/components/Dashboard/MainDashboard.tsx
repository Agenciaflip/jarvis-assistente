'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/store/useAuth'
import { useJarvis } from '@/store/useJarvis'
import { LogOut, CheckSquare, Calendar as CalendarIcon, DollarSign, Menu, X } from 'lucide-react'
import JarvisOrb from './JarvisOrb'
import VoiceDisplay from './VoiceDisplay'
import Tasks from '../Modules/Tasks'
import Calendar from '../Modules/Calendar'
import Finance from '../Modules/Finance'
import ParticlesBackground from '../Jarvis/ParticlesBackground'

type Tab = 'home' | 'tasks' | 'calendar' | 'finance'

export default function MainDashboard() {
  const { user, logout } = useAuth()
  const { speak } = useJarvis()
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [hasGreeted, setHasGreeted] = useState(false)

  // Boas-vindas ao entrar
  useEffect(() => {
    if (!hasGreeted && user) {
      setTimeout(() => {
        speak(`Seja bem-vindo, ${user.name}. Estou aqui para ajudar você a organizar suas tarefas, agenda e finanças. Como posso te auxiliar hoje?`)
        setHasGreeted(true)
      }, 1000)
    }
  }, [hasGreeted, user, speak])

  const tabs = [
    { id: 'home' as Tab, name: 'Início', icon: Menu },
    { id: 'tasks' as Tab, name: 'Tarefas', icon: CheckSquare },
    { id: 'calendar' as Tab, name: 'Agenda', icon: CalendarIcon },
    { id: 'finance' as Tab, name: 'Financeiro', icon: DollarSign }
  ]

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background */}
      <ParticlesBackground />

      {/* Voice Display */}
      <VoiceDisplay />

      {/* Layout */}
      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: isSidebarOpen ? 0 : -300 }}
          className="w-64 bg-black/50 backdrop-blur-xl border-r border-white/10 flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 flex items-center justify-center text-xl font-bold text-white">
                J
              </div>
              <div>
                <h2 className="text-white font-bold">JARVIS</h2>
                <p className="text-xs text-gray-400">Assistente IA</p>
              </div>
            </div>

            {/* User info */}
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium text-sm truncate">{user?.name}</p>
                <p className="text-gray-400 text-xs truncate">{user?.email}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-white'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.name}</span>
                </button>
              )
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-white/10">
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span>Sair</span>
            </button>
          </div>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {/* Toggle sidebar button */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="fixed top-6 left-6 z-20 p-3 bg-black/50 backdrop-blur-xl border border-white/10 rounded-lg text-white hover:bg-white/10 transition-all"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="p-8 max-w-7xl mx-auto">
            {/* Home - Jarvis Central */}
            {activeTab === 'home' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center min-h-[80vh]"
              >
                <JarvisOrb />

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center mt-8"
                >
                  <h1 className="text-4xl font-bold text-white mb-4">
                    Olá, {user?.name}
                  </h1>
                  <p className="text-gray-400 text-lg mb-8">
                    Como posso te ajudar hoje?
                  </p>

                  {/* Quick actions */}
                  <div className="flex gap-4 justify-center">
                    {tabs.slice(1).map((tab) => {
                      const Icon = tab.icon
                      return (
                        <motion.button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white flex items-center gap-3 transition-all"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Icon className="w-5 h-5" />
                          {tab.name}
                        </motion.button>
                      )
                    })}
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* Tasks */}
            {activeTab === 'tasks' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Tasks />
              </motion.div>
            )}

            {/* Calendar */}
            {activeTab === 'calendar' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Calendar />
              </motion.div>
            )}

            {/* Finance */}
            {activeTab === 'finance' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Finance />
              </motion.div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
