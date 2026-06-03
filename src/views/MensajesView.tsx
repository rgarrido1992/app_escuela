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
      {/* Left panel — context */}
      <div className="space-y-4">
        <div className="bg-rose-50 rounded-2xl p-5 border border-rose-100">
          <div className="flex items-center gap-2 mb-3">
            <Home className="w-4 h-4 text-rose-400" />
            <span className="text-rose-300 font-bold">·</span>
            <span className="text-lg">🏫</span>
            <h2 className="text-sm font-bold text-rose-700 ml-1">Canal familiar</h2>
          </div>
          <p className="text-xs text-rose-500 leading-relaxed">
            Espacio de comunicación directa entre el equipo educativo y la familia de Adrián.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-4 h-4 text-teal-400" />
            <h3 className="text-xs font-bold text-teal-600 uppercase tracking-wide">Pregunta activa</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            ¿Qué sonido o textura nueva ha captado la atención de Adrián este fin de semana?{' '}
            <span className="font-semibold text-teal-600">¡Contadnos para prepararlo en el aula el lunes!</span>
          </p>
        </div>

        <div className="bg-teal-50 rounded-2xl p-5 border border-teal-100">
          <h3 className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-3">
            📊 Actividad del canal
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Mensajes esta semana</span>
              <span className="font-bold text-teal-600">5</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Último mensaje</span>
              <span className="font-bold text-teal-600">Hoy</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Participación familia</span>
              <span className="font-bold text-green-500">Alta ✓</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — chat (spans 2 cols) */}
      <div className="col-span-2 flex flex-col gap-4">
        <div className="flex-1 bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-3 overflow-y-auto min-h-0" style={{ maxHeight: 'calc(100vh - 260px)' }}>
          {messages.map(({ id, from, text, time }) => (
            <div key={id} className={`flex flex-col ${from === 'familia' ? 'items-end' : 'items-start'}`}>
              <div className={`text-[10px] font-semibold mb-1 ${from === 'familia' ? 'text-rose-400' : 'text-teal-400'}`}>
                {from === 'familia' ? '👨‍👩‍👦 Familia' : '🏫 Escuela'} · {time}
              </div>
              <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                from === 'familia'
                  ? 'bg-rose-100 text-rose-800 rounded-tr-sm'
                  : 'bg-teal-50 text-teal-800 rounded-tl-sm'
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
            className="flex-1 text-sm bg-rose-50 border border-rose-100 rounded-xl px-4 py-2.5 text-slate-600 placeholder:text-slate-300 outline-none focus:ring-2 focus:ring-rose-200"
          />
          <button
            onClick={send}
            className="bg-rose-400 hover:bg-rose-500 active:scale-95 text-white rounded-xl px-4 py-2.5 transition-all flex items-center gap-2 shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="text-sm font-semibold">Enviar</span>
          </button>
        </div>
      </div>
    </div>
  )
}
