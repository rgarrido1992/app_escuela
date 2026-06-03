import { useState } from 'react'
import TopBar from './components/TopBar'
import Sidebar from './components/Sidebar'
import HoyView from './views/HoyView'
import SemanaView from './views/SemanaView'
import MensajesView from './views/MensajesView'
import PerfilView from './views/PerfilView'

export type Tab = 'hoy' | 'semana' | 'mensajes' | 'perfil'

const titles: Record<Tab, string> = {
  hoy:      'Hoy — Diario de Adrián',
  semana:   'Vista Semanal',
  mensajes: 'Puente Casa-Escuela',
  perfil:   'Perfil de Adrián',
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('hoy')

  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar title={titles[activeTab]} />
        <main className="flex-1 overflow-y-auto p-6">
          {activeTab === 'hoy'      && <HoyView />}
          {activeTab === 'semana'   && <SemanaView />}
          {activeTab === 'mensajes' && <MensajesView />}
          {activeTab === 'perfil'   && <PerfilView />}
        </main>
      </div>
    </div>
  )
}
