import { useState } from 'react'
import TopBar from './components/TopBar'
import BottomNav from './components/BottomNav'
import HoyView from './views/HoyView'
import SemanaView from './views/SemanaView'
import MensajesView from './views/MensajesView'
import PerfilView from './views/PerfilView'

export type Tab = 'hoy' | 'semana' | 'mensajes' | 'perfil'

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('hoy')

  return (
    <div className="min-h-screen flex justify-center md:items-center md:py-6">
      <div className="w-full max-w-[390px] h-screen md:h-[820px] flex flex-col bg-cyan-50 md:rounded-3xl md:shadow-2xl overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto px-4">
          {activeTab === 'hoy'      && <HoyView />}
          {activeTab === 'semana'   && <SemanaView />}
          {activeTab === 'mensajes' && <MensajesView />}
          {activeTab === 'perfil'   && <PerfilView />}
        </main>
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  )
}
