import { useState } from 'react'
import { CheckCircle2, Circle } from 'lucide-react'

const initialItems = [
  { id: 1, text: 'Ha buscado su juguete al caerse.',      checked: true  },
  { id: 2, text: 'Ha reaccionado a nuestro tono de voz.', checked: true  },
  { id: 3, text: 'Ha señalado con el dedo un objeto.',     checked: false },
  { id: 4, text: 'Ha imitado un gesto facial.',            checked: false },
  { id: 5, text: 'Ha respondido a su nombre.',             checked: false },
]

export default function AchievementsList() {
  const [items, setItems] = useState(initialItems)
  const done = items.filter(i => i.checked).length

  const toggle = (id: number) =>
    setItems(prev => prev.map(i => i.id === id ? { ...i, checked: !i.checked } : i))

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xs font-bold text-teal-600 uppercase tracking-wide">
          🏅 Logros
        </h2>
        <span className="text-xs font-bold text-teal-500 bg-teal-50 px-2 py-0.5 rounded-full">
          {done}/{items.length}
        </span>
      </div>

      <div className="w-full h-1.5 bg-slate-100 rounded-full mb-3 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-teal-400 to-green-400 rounded-full transition-all duration-500"
          style={{ width: `${(done / items.length) * 100}%` }}
        />
      </div>

      <ul className="space-y-2">
        {items.map(({ id, text, checked }) => (
          <li key={id}>
            <button
              onClick={() => toggle(id)}
              className="w-full flex items-start gap-2 text-left group"
            >
              {checked
                ? <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                : <Circle className="w-4 h-4 text-slate-200 mt-0.5 shrink-0 group-hover:text-slate-300 transition-colors" />
              }
              <span className={`text-xs leading-relaxed transition-all ${
                checked ? 'text-slate-600 font-medium' : 'text-slate-300'
              }`}>
                {text}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
