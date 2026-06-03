import EmotionalThermometer from '../components/EmotionalThermometer'
import InterestFocus from '../components/InterestFocus'
import AchievementsList from '../components/AchievementsList'

const stats = [
  { emoji: '⏰', label: 'En aula',      value: '4h 30m', bg: 'bg-teal-50',   text: 'text-teal-600'  },
  { emoji: '🎯', label: 'Actividades',  value: '6',      bg: 'bg-amber-50',  text: 'text-amber-600' },
  { emoji: '⭐', label: 'Logros hoy',   value: '2/5',    bg: 'bg-rose-50',   text: 'text-rose-500'  },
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
    <div className="py-4 space-y-3">
      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-2">
        {stats.map(({ emoji, label, value, bg, text }) => (
          <div key={label} className={`${bg} rounded-2xl p-3 text-center`}>
            <div className="text-xl mb-1">{emoji}</div>
            <div className={`text-sm font-bold ${text}`}>{value}</div>
            <div className="text-[10px] text-slate-400 font-medium">{label}</div>
          </div>
        ))}
      </div>

      {/* Thermometer — full width, interactive */}
      <EmotionalThermometer />

      {/* Two-column grid */}
      <div className="grid grid-cols-2 gap-3">
        <InterestFocus />
        <AchievementsList />
      </div>

      {/* Activity timeline — horizontal scroll */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-3">
          📅 Rutina del día
        </h2>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {timeline.map(({ time, label, emoji, done }) => (
            <div
              key={time}
              className={`flex flex-col items-center gap-1 shrink-0 px-3 py-2 rounded-xl border ${
                done
                  ? 'bg-teal-50 border-teal-100'
                  : 'bg-slate-50 border-slate-100'
              }`}
            >
              <span className="text-lg">{emoji}</span>
              <span className={`text-[10px] font-bold ${done ? 'text-teal-600' : 'text-slate-400'}`}>
                {label}
              </span>
              <span className={`text-[9px] ${done ? 'text-teal-400' : 'text-slate-300'}`}>
                {time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
