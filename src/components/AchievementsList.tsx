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
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-teal-700">
          🏅 Logros
        </h2>
        <span className="text-sm font-bold text-teal-700 bg-teal-100 px-2.5 py-0.5 rounded-full">
          {done}/{items.length}
        </span>
      </div>

      <div className="w-full h-2 bg-slate-200 rounded-full mb-4 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-teal-400 to-green-400 rounded-full transition-all duration-500"
          style={{ width: `${(done / items.length) * 100}%` }}
        />
      </div>

      <ul className="space-y-2.5">
        {items.map(({ id, text, checked }) => (
          <li key={id}>
            <button
              onClick={() => toggle(id)}
              className="w-full flex items-start gap-3 text-left group"
            >
              {checked
                ? <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                : <Circle className="w-5 h-5 text-slate-300 mt-0.5 shrink-0 group-hover:text-slate-400 transition-colors" />
              }
              <span className={`text-sm leading-relaxed transition-all ${
                checked ? 'text-slate-700 font-semibold' : 'text-slate-400'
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
