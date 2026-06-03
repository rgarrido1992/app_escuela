import { Star } from 'lucide-react'

const areas = [
  { icon: '👁',  label: 'Contacto visual', value: 65, color: 'bg-teal-400'   },
  { icon: '🎵',  label: 'Resp. auditiva',  value: 80, color: 'bg-amber-400'  },
  { icon: '🤲',  label: 'Mot. fina',       value: 45, color: 'bg-rose-400'   },
  { icon: '💬',  label: 'Comunicación',    value: 55, color: 'bg-violet-400' },
]

const milestones = [
  { emoji: '🎵', text: 'Primera reacción sostenida a música en vivo',  date: 'May 2025' },
  { emoji: '👁', text: 'Contacto visual de 3 min. continuos',           date: '28 May'   },
  { emoji: '👐', text: 'Primeros intentos de imitación gestual',        date: '31 May'   },
]

const team = [
  { name: 'Lucía M.', role: 'Tutora',    emoji: '👩‍🏫' },
  { name: 'Carlos R.', role: 'Logopeda', emoji: '🗣'   },
  { name: 'Ana T.',    role: 'PT',        emoji: '🧠'   },
]

const notes = [
  '🌟 Estimulación auditiva prioritaria esta semana.',
  '🤲 Introducir texturas nuevas: arena, tela rugosa.',
  '🍎 Aumentar autonomía en la merienda.',
]

export default function PerfilView() {
  return (
    <div className="py-4 space-y-3">
      {/* Profile hero */}
      <div className="bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl p-5 text-white shadow-md">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white/50 flex items-center justify-center text-4xl select-none">
            🐣
          </div>
          <div>
            <h2 className="text-lg font-bold">Adrián G.</h2>
            <p className="text-teal-100 text-xs">18 meses · Aula Pollitos 🐥</p>
            <div className="flex items-center gap-0.5 mt-1.5">
              {[1, 2, 3, 4, 5].map(i => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${i <= 3 ? 'fill-yellow-300 text-yellow-300' : 'text-white/30'}`}
                />
              ))}
              <span className="text-[10px] text-teal-100 ml-1">Nivel 3</span>
            </div>
          </div>
        </div>
      </div>

      {/* Development areas */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-3">
          📊 Áreas de desarrollo
        </h2>
        <div className="space-y-3">
          {areas.map(({ icon, label, value, color }) => (
            <div key={label}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-slate-500 font-medium">{icon} {label}</span>
                <span className="text-xs font-bold text-slate-400">{value}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${color} rounded-full`} style={{ width: `${value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Milestones */}
      <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100">
        <h2 className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-3">
          ✨ Hitos recientes
        </h2>
        <ul className="space-y-2.5">
          {milestones.map(({ emoji, text, date }) => (
            <li key={text} className="flex items-start gap-2">
              <span className="text-base leading-none mt-0.5">{emoji}</span>
              <div>
                <p className="text-xs text-amber-700 leading-relaxed">{text}</p>
                <p className="text-[10px] text-amber-400 font-semibold">{date}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Care notes */}
      <div className="bg-teal-50 rounded-2xl p-4 border border-teal-100">
        <h2 className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-3">
          📋 Notas de seguimiento
        </h2>
        <ul className="space-y-1.5">
          {notes.map(note => (
            <li key={note} className="text-xs text-teal-700 leading-relaxed">{note}</li>
          ))}
        </ul>
      </div>

      {/* Care team */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-3">
          👥 Equipo educativo
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {team.map(({ name, role, emoji }) => (
            <div key={name} className="bg-teal-50 rounded-xl p-2.5 text-center">
              <div className="text-2xl mb-1">{emoji}</div>
              <div className="text-[11px] font-bold text-teal-700">{name}</div>
              <div className="text-[10px] text-teal-400">{role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
