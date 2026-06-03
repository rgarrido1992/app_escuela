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
  { name: 'Lucía M.',  role: 'Tutora',    emoji: '👩‍🏫' },
  { name: 'Carlos R.', role: 'Logopeda',  emoji: '🗣'   },
  { name: 'Ana T.',    role: 'PT',        emoji: '🧠'   },
]

const notes = [
  '🌟 Estimulación auditiva prioritaria esta semana.',
  '🤲 Introducir texturas nuevas: arena, tela rugosa.',
  '🍎 Aumentar autonomía progresiva en la merienda.',
]

export default function PerfilView() {
  return (
    <div className="grid grid-cols-3 gap-5">
      {/* Left column */}
      <div className="space-y-4">
        {/* Profile hero */}
        <div className="bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl p-6 text-white shadow-md">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-20 h-20 rounded-full bg-white/20 border-2 border-white/50 flex items-center justify-center text-5xl select-none">
              🐣
            </div>
            <div>
              <h2 className="text-xl font-bold">Adrián G.</h2>
              <p className="text-teal-100 text-sm">18 meses · Aula Pollitos 🐥</p>
              <div className="flex items-center justify-center gap-0.5 mt-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i <= 3 ? 'fill-yellow-300 text-yellow-300' : 'text-white/30'}`}
                  />
                ))}
                <span className="text-xs text-teal-100 ml-1.5">Nivel 3</span>
              </div>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-3">
            👥 Equipo educativo
          </h2>
          <div className="space-y-2.5">
            {team.map(({ name, role, emoji }) => (
              <div key={name} className="flex items-center gap-3 bg-teal-50 rounded-xl p-2.5">
                <span className="text-2xl">{emoji}</span>
                <div>
                  <div className="text-sm font-bold text-teal-700">{name}</div>
                  <div className="text-xs text-teal-400">{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Middle column */}
      <div className="space-y-4">
        {/* Development areas */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-4">
            📊 Áreas de desarrollo
          </h2>
          <div className="space-y-4">
            {areas.map(({ icon, label, value, color }) => (
              <div key={label}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm text-slate-500 font-medium">{icon} {label}</span>
                  <span className="text-sm font-bold text-slate-400">{value}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${color} rounded-full`} style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Care notes */}
        <div className="bg-teal-50 rounded-2xl p-5 border border-teal-100">
          <h2 className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-3">
            📋 Notas de seguimiento
          </h2>
          <ul className="space-y-2">
            {notes.map(note => (
              <li key={note} className="text-sm text-teal-700 leading-relaxed">{note}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right column */}
      <div className="space-y-4">
        {/* Milestones */}
        <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
          <h2 className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-4">
            ✨ Hitos recientes
          </h2>
          <ul className="space-y-3">
            {milestones.map(({ emoji, text, date }) => (
              <li key={text} className="flex items-start gap-3">
                <span className="text-2xl leading-none mt-0.5">{emoji}</span>
                <div>
                  <p className="text-sm text-amber-700 leading-relaxed">{text}</p>
                  <p className="text-xs text-amber-400 font-semibold mt-0.5">{date}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-teal-600">27</div>
            <div className="text-xs text-slate-400 font-medium">Actividades este mes</div>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-amber-500">9</div>
            <div className="text-xs text-slate-400 font-medium">Logros este mes</div>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm col-span-2">
            <div className="text-2xl font-bold text-green-500">↑ 12%</div>
            <div className="text-xs text-slate-400 font-medium">Progreso vs. mes anterior</div>
          </div>
        </div>
      </div>
    </div>
  )
}
