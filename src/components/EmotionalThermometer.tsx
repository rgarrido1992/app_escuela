import { useState } from 'react'
import { Frown, Meh, Smile } from 'lucide-react'

type Emotion = 'triste' | 'tranquilo' | 'feliz'

const emotions = [
  {
    id: 'triste'    as Emotion,
    Icon: Frown,
    label: 'Triste',
    iconColor: 'text-slate-500',
    bg: 'bg-slate-100',
    ring: 'ring-slate-400',
    text: 'Adrián ha tenido un día difícil. Ha necesitado más apoyo y calma de lo habitual. 💙',
  },
  {
    id: 'tranquilo' as Emotion,
    Icon: Meh,
    label: 'Tranquilo',
    iconColor: 'text-amber-500',
    bg: 'bg-amber-100',
    ring: 'ring-amber-400',
    text: 'Adrián ha estado tranquilo y concentrado. Ha participado a su ritmo durante las actividades. 🌿',
  },
  {
    id: 'feliz'     as Emotion,
    Icon: Smile,
    label: 'Feliz',
    iconColor: 'text-yellow-500',
    bg: 'bg-yellow-100',
    ring: 'ring-yellow-400',
    text: 'Hoy Adrián ha estado muy feliz y nos ha regalado muchas sonrisas. ¡Ha sido un día precioso! 😊',
  },
]

export default function EmotionalThermometer() {
  const [selected, setSelected] = useState<Emotion>('feliz')
  const current = emotions.find(e => e.id === selected)!

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h2 className="text-sm font-bold text-teal-700 mb-4">
        🌡️ Termómetro Emocional
      </h2>

      <div className="flex justify-around mb-4">
        {emotions.map(({ id, Icon, label, iconColor, bg, ring }) => {
          const active = selected === id
          return (
            <button
              key={id}
              onClick={() => setSelected(id)}
              className={`flex flex-col items-center gap-2 px-5 py-3 rounded-xl transition-all duration-200 cursor-pointer ${
                active ? `${bg} ring-2 ${ring} scale-105 shadow-sm` : 'opacity-40 hover:opacity-60'
              }`}
            >
              <Icon
                className={`transition-all duration-200 ${active ? 'w-10 h-10' : 'w-8 h-8'} ${iconColor}`}
                strokeWidth={1.5}
              />
              <span className="text-sm font-bold text-slate-600">{label}</span>
            </button>
          )
        })}
      </div>

      <p className="text-sm text-slate-700 bg-teal-50 rounded-xl px-4 py-3 leading-relaxed">
        {current.text}
      </p>
    </div>
  )
}
