import { useState, useRef, useEffect } from 'react'
import { Send, Home, Info } from 'lucide-react'

type Message = {
  id: number
  from: 'escuela' | 'familia'
  text: string
  time: string
}

const initialMessages: Message[] = [
  { id: 1, from: 'escuela',  text: '¡Buenos días familia! Esta semana estamos trabajando la estimulación auditiva con Adrián. 🎵', time: '9:00' },
  { id: 2, from: 'familia',  text: 'Buenos días! En casa también reacciona mucho a la música. Le ponemos canciones por la mañana y se calma enseguida.', time: '9:15' },
  { id: 3, from: 'escuela',  text: '¡Perfecto! Hoy hemos usado el ukelele y ha mantenido contacto visual durante 3 minutos seguidos. ¡Un gran avance! 👁✨', time: '14:30' },
  { id: 4, from: 'familia',  text: 'El fin de semana probamos unas maracas y también le llamaron mucho la atención 🎶', time: '16:45' },
  { id: 5, from: 'escuela',  text: 'Familia, ¿qué sonido o textura nueva ha captado la atención de Adrián este fin de semana? ¡Contadnos para prepararlo en el aula el lunes! 🏠💬', time: 'Hoy' },
]

export default function MensajesView() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = () => {
    const text = input.trim()
    if (!text) return
    const now = new Date()
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`
    setMessages(prev => [...prev, { id: Date.now(), from: 'familia', text, time }])
    setInput('')
  }

  return (
    <div className="grid grid-cols-3 gap-5 h-full">
      {/* Left panel */}
      <div className="space-y-4">
        <div className="bg-rose-100 rounded-2xl p-5 border border-rose-200">
          <div className="flex items-center gap-2 mb-3">
            <Home className="w-5 h-5 text-rose-500" />
            <span className="text-rose-400 font-bold">·</span>
            <span className="text-xl">🏫</span>
            <h2 className="text-base font-bold text-rose-700 ml-1">Canal familiar</h2>
          </div>
          <p className="text-sm text-rose-700 leading-relaxed">
            Espacio de comunicación directa entre el equipo educativo y la familia de Adrián.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-5 h-5 text-teal-500" />
            <h3 className="text-sm font-bold text-teal-700">Pregunta activa</h3>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            ¿Qué sonido o textura nueva ha captado la atención de Adrián este fin de semana?{' '}
            <span className="font-bold text-teal-700">¡Contadnos para prepararlo en el aula el lunes!</span>
          </p>
        </div>

        <div className="bg-teal-100 rounded-2xl p-5 border border-teal-200">
          <h3 className="text-sm font-bold text-teal-700 mb-3">
            📊 Actividad del canal
          </h3>
          <div className="space-y-2.5">
            <div className="flex justify-between">
              <span className="text-sm text-slate-600">Mensajes esta semana</span>
              <span className="text-sm font-bold text-teal-700">5</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-slate-600">Último mensaje</span>
              <span className="text-sm font-bold text-teal-700">Hoy</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-slate-600">Participación familia</span>
              <span className="text-sm font-bold text-green-600">Alta ✓</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat — 2 cols */}
      <div className="col-span-2 flex flex-col gap-4">
        <div
          className="flex-1 bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4 overflow-y-auto"
          style={{ maxHeight: 'calc(100vh - 260px)' }}
        >
          {messages.map(({ id, from, text, time }) => (
            <div key={id} className={`flex flex-col ${from === 'familia' ? 'items-end' : 'items-start'}`}>
              <div className={`text-xs font-bold mb-1 ${from === 'familia' ? 'text-rose-500' : 'text-teal-500'}`}>
                {from === 'familia' ? '👨‍👩‍👦 Familia' : '🏫 Escuela'} · {time}
              </div>
              <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                from === 'familia'
                  ? 'bg-rose-100 text-rose-900 rounded-tr-sm'
                  : 'bg-teal-100 text-teal-900 rounded-tl-sm'
              }`}>
                {text}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm flex gap-3 items-center shrink-0">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Escribe un mensaje a la escuela..."
            className="flex-1 text-sm bg-rose-50 border-2 border-rose-200 rounded-xl px-4 py-2.5 text-slate-700 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-rose-300"
          />
          <button
            onClick={send}
            className="bg-rose-500 hover:bg-rose-600 active:scale-95 text-white rounded-xl px-5 py-2.5 transition-all flex items-center gap-2 shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="text-sm font-bold">Enviar</span>
          </button>
        </div>
      </div>
    </div>
  )
}
