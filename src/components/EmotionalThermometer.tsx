import { useState } from 'react'
import { Frown, Meh, Smile } from 'lucide-react'

type Emotion = 'triste' | 'tranquilo' | 'feliz'

const emotions = [
  {
    id: 'triste'    as Emotion,
    Icon: Frown,
    label: 'Triste',
    iconColor: 'text-slate-400',
    bg: 'bg-slate-50',
    ring: 'ring-slate-300',
    text: 'Adrián ha tenido un día difícil. Ha necesitado más apoyo y calma de lo habitual. 💙',
  },
  {
    id: 'tranquilo' as Emotion,
    Icon: Meh,
    label: 'Tranquilo',
    iconColor: 'text-amber-400',
    bg: 'bg-amber-50',
    ring: 'ring-amber-300',
    text: 'Adrián ha estado tranquilo y concentrado. Ha participado a su ritmo durante las actividades. 🌿',
  },
  {
    id: 'feliz'     as Emotion,
    Icon: Smile,
    label: 'Feliz',
    iconColor: 'text-yellow-400',
    bg: 'bg-yellow-50',
    ring: 'ring-yellow-300',
    text: 'Hoy Adrián ha estado muy feliz y nos ha regalado muchas sonrisas. ¡Ha sido un día precioso! 😊',
  },
]

export default function EmotionalThermometer() {
  const [selected, setSelected] = useState<Emotion>('feliz')
  const current = emotions.find(e => e.id === selected)!

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <h2 className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-3">
        🌡️ Termómetro Emocional
      </h2>

      <div className="flex justify-around mb-3">
        {emotions.map(({ id, Icon, label, iconColor, bg, ring }) => {
          const active = selected === id
          return (
            <button
              key={id}
              onClick={() => setSelected(id)}
              className={`flex flex-col items-center gap-1.5 px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
                active ? `${bg} ring-2 ${ring} scale-110 shadow-sm` : 'opacity-35 hover:opacity-55'
              }`}
            >
              <Icon
                className={`transition-all duration-200 ${active ? 'w-9 h-9' : 'w-7 h-7'} ${iconColor}`}
                strokeWidth={1.5}
              />
              <span className="text-[11px] font-semibold text-slate-500">{label}</span>
            </button>
          )
        })}
      </div>

      <p className="text-xs text-slate-500 bg-teal-50 rounded-xl px-3 py-2.5 leading-relaxed">
        {current.text}
      </p>
    </div>
  )
}
