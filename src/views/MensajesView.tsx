import { useState, useRef, useEffect } from 'react'
import { Send, Home } from 'lucide-react'

type Message = {
  id: number
  from: 'escuela' | 'familia'
  text: string
  time: string
}

const initialMessages: Message[] = [
  { id: 1, from: 'escuela',  text: '¡Buenos días familia! Esta semana estamos trabajando mucho la estimulación auditiva con Adrián. 🎵', time: '9:00' },
  { id: 2, from: 'familia',  text: 'Buenos días! En casa también reacciona mucho a la música. Le ponemos canciones por la mañana y se calma enseguida.', time: '9:15' },
  { id: 3, from: 'escuela',  text: '¡Perfecto! Hoy hemos usado el ukelele y ha mantenido contacto visual durante 3 minutos seguidos. ¡Un gran avance! 👁✨', time: '14:30' },
  { id: 4, from: 'familia',  text: 'El fin de semana probamos unas maracas y también le llamaron mucho la atención 🎶', time: '16:45' },
  { id: 5, from: 'escuela',  text: '¡Genial! Familia, ¿qué sonido o textura nueva ha captado la atención de Adrián este fin de semana? ¡Contadnos para prepararlo en el aula el lunes! 🏠💬', time: 'Hoy' },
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
    <div className="py-4 flex flex-col gap-3">
      {/* Header */}
      <div className="bg-rose-50 rounded-2xl p-4 border border-rose-100 flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-1 text-rose-400">
          <Home className="w-4 h-4" />
          <span className="font-bold">·</span>
          <span className="text-lg">🏫</span>
        </div>
        <div>
          <h2 className="text-sm font-bold text-rose-700">El Puente Casa-Escuela</h2>
          <p className="text-xs text-rose-400">Canal directo con la familia de Adrián</p>
        </div>
      </div>

      {/* Chat messages */}
      <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-3 overflow-y-auto" style={{ maxHeight: '420px' }}>
        {messages.map(({ id, from, text, time }) => (
          <div key={id} className={`flex flex-col ${from === 'familia' ? 'items-end' : 'items-start'}`}>
            <div className={`text-[10px] font-semibold mb-1 ${from === 'familia' ? 'text-rose-400' : 'text-teal-400'}`}>
              {from === 'familia' ? '👨‍👩‍👦 Familia' : '🏫 Escuela'} · {time}
            </div>
            <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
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

      {/* Input */}
      <div className="bg-white rounded-2xl p-3 shadow-sm flex gap-2 items-center shrink-0">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Escribe un mensaje a la escuela..."
          className="flex-1 text-xs bg-rose-50 border border-rose-100 rounded-xl px-3 py-2 text-slate-600 placeholder:text-slate-300 outline-none focus:ring-2 focus:ring-rose-200"
        />
        <button
          onClick={send}
          className="bg-rose-400 hover:bg-rose-500 active:scale-95 text-white rounded-xl p-2 transition-all shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
