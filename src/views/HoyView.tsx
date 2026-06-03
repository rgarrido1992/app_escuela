import EmotionalThermometer from '../components/EmotionalThermometer'
import InterestFocus from '../components/InterestFocus'
import AchievementsList from '../components/AchievementsList'

const stats = [
  { emoji: '⏰', label: 'En aula',     value: '4h 30m', bg: 'bg-teal-100',   text: 'text-teal-700'   },
  { emoji: '🎯', label: 'Actividades', value: '6',      bg: 'bg-amber-100',  text: 'text-amber-700'  },
  { emoji: '⭐', label: 'Logros hoy',  value: '2 / 5',  bg: 'bg-violet-100', text: 'text-violet-700' },
  { emoji: '😊', label: 'Estado',      value: 'Feliz',  bg: 'bg-rose-100',   text: 'text-rose-600'   },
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
          <div key={label} className={`${bg} rounded-2xl p-4 flex items-center gap-4`}>
            <span className="text-3xl">{emoji}</span>
            <div>
              <div className={`text-xl font-bold ${text}`}>{value}</div>
              <div className="text-sm text-slate-600 font-medium">{label}</div>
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

      {/* Timeline — full width */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h2 className="text-sm font-bold text-teal-700 mb-4">
          📅 Rutina del día
        </h2>
        <div className="flex items-center gap-2">
          {timeline.map(({ time, label, emoji, done }, i) => (
            <div key={time} className="flex items-center gap-2 flex-1">
              <div className={`flex-1 flex flex-col items-center gap-2 py-3 rounded-xl border-2 ${
                done
                  ? 'bg-teal-50 border-teal-200'
                  : 'bg-slate-50 border-slate-200'
              }`}>
                <span className="text-2xl">{emoji}</span>
                <span className={`text-sm font-bold ${done ? 'text-teal-700' : 'text-slate-500'}`}>
                  {label}
                </span>
                <span className={`text-xs font-medium ${done ? 'text-teal-500' : 'text-slate-400'}`}>
                  {time}
                </span>
              </div>
              {i < timeline.length - 1 && (
                <div className={`w-4 h-1 shrink-0 rounded-full ${done ? 'bg-teal-300' : 'bg-slate-200'}`} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
