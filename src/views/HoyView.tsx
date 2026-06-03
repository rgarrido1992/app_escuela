import EmotionalThermometer from '../components/EmotionalThermometer'
import InterestFocus from '../components/InterestFocus'
import AchievementsList from '../components/AchievementsList'

const stats = [
  { emoji: '⏰', label: 'En aula',      value: '4h 30m', bg: 'bg-teal-50',    text: 'text-teal-600'   },
  { emoji: '🎯', label: 'Actividades',  value: '6',      bg: 'bg-amber-50',   text: 'text-amber-600'  },
  { emoji: '⭐', label: 'Logros hoy',   value: '2 / 5',  bg: 'bg-violet-50',  text: 'text-violet-600' },
  { emoji: '😊', label: 'Estado',       value: 'Feliz',  bg: 'bg-rose-50',    text: 'text-rose-500'   },
]

const timeline = [
  { time: '9:00',  label: 'Llegada',  emoji: '🏫', done: true  },
  { time: '9:30',  label: 'Música',   emoji: '🎵', done: true  },
  { time: '10:30', label: 'Juego',    emoji: '🧸', done: true  },
  { time: '11:30', label: 'Merienda', emoji: '🍎', done: true  },
  { time: '12:00', label: 'Cuento',   emoji: '📖', done: false },
  { time: '13:00', label: 'Recogida', emoji: '👋', done: false },
]

export default function HoyView() {
  return (
    <div className="space-y-5">
      {/* 4-col stats */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map(({ emoji, label, value, bg, text }) => (
          <div key={label} className={`${bg} rounded-2xl p-4 flex items-center gap-3`}>
            <span className="text-3xl">{emoji}</span>
            <div>
              <div className={`text-lg font-bold ${text}`}>{value}</div>
              <div className="text-xs text-slate-400 font-medium">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 3-col main grid */}
      <div className="grid grid-cols-3 gap-4">
        <EmotionalThermometer />
        <InterestFocus />
        <AchievementsList />
      </div>

      {/* Timeline — full width, items in a row */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h2 className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-4">
          📅 Rutina del día
        </h2>
        <div className="flex items-center gap-2">
          {timeline.map(({ time, label, emoji, done }, i) => (
            <div key={time} className="flex items-center gap-2 flex-1">
              <div className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border ${
                done ? 'bg-teal-50 border-teal-100' : 'bg-slate-50 border-slate-100'
              }`}>
                <span className="text-2xl">{emoji}</span>
                <span className={`text-xs font-bold ${done ? 'text-teal-600' : 'text-slate-400'}`}>
                  {label}
                </span>
                <span className={`text-[10px] ${done ? 'text-teal-400' : 'text-slate-300'}`}>
                  {time}
                </span>
              </div>
              {i < timeline.length - 1 && (
                <div className={`w-4 h-0.5 shrink-0 ${done ? 'bg-teal-200' : 'bg-slate-100'}`} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
