import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const days = [
  { id: 'lun', label: 'Lun', date: '27', mood: '😐', summary: 'Día tranquilo. Actividades de música y pintura.', activities: 5, achievements: 1 },
  { id: 'mar', label: 'Mar', date: '28', mood: '😊', summary: 'Adrián muy activo. Gran sesión de música con el ukelele y mucho contacto visual.', activities: 6, achievements: 2 },
  { id: 'mie', label: 'Mié', date: '29', mood: '😢', summary: 'Día difícil. Adrián ha necesitado más apoyo y calma de lo habitual.', activities: 4, achievements: 1 },
  { id: 'jue', label: 'Jue', date: '30', mood: '😐', summary: 'Recuperación. Buen trabajo con texturas y sonidos nuevos del entorno.', activities: 5, achievements: 2 },
  { id: 'vie', label: 'Vie', date: '31', mood: '😊', summary: 'Excelente día. Ha imitado varios gestos y mantenido contacto visual prolongado.', activities: 7, achievements: 3 },
]

const highlights = [
  { emoji: '🎵', text: 'Fascinación continua con instrumentos musicales' },
  { emoji: '👁', text: 'Mejora notable en contacto visual sostenido' },
  { emoji: '👐', text: 'Primeros intentos de imitación gestual' },
]

export default function SemanaView() {
  const [selectedDay, setSelectedDay] = useState('mar')
  const day = days.find(d => d.id === selectedDay)!

  return (
    <div className="grid grid-cols-2 gap-5">
      {/* Left column */}
      <div className="space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <button className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-base font-bold text-teal-700">27 mayo – 2 junio 2025</span>
            <button className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-2">
            {days.map(({ id, label, date, mood }) => {
              const active = selectedDay === id
              return (
                <button
                  key={id}
                  onClick={() => setSelectedDay(id)}
                  className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl transition-all duration-200 ${
                    active
                      ? 'bg-teal-500 text-white shadow-md scale-105'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  <span className="text-xs font-bold">{label}</span>
                  <span className={`text-base font-bold ${active ? 'text-white' : 'text-slate-700'}`}>{date}</span>
                  <span className="text-xl">{mood}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-bold text-teal-700">Resumen del día</h3>
            <span className="text-3xl">{day.mood}</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed mb-4">{day.summary}</p>
          <div className="flex gap-3">
            <div className="flex-1 bg-teal-100 rounded-xl p-3 text-center">
              <div className="text-2xl font-bold text-teal-700">{day.activities}</div>
              <div className="text-sm text-teal-600 font-semibold">Actividades</div>
            </div>
            <div className="flex-1 bg-green-100 rounded-xl p-3 text-center">
              <div className="text-2xl font-bold text-green-700">{day.achievements}</div>
              <div className="text-sm text-green-600 font-semibold">Logros</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right column */}
      <div className="space-y-4">
        <div className="bg-amber-100 rounded-2xl p-5 border border-amber-200">
          <h2 className="text-sm font-bold text-amber-800 mb-4">
            ✨ Destacados de la semana
          </h2>
          <ul className="space-y-3">
            {highlights.map(({ emoji, text }) => (
              <li key={text} className="flex items-start gap-3">
                <span className="text-xl leading-none mt-0.5">{emoji}</span>
                <span className="text-sm text-amber-800 leading-relaxed font-medium">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-teal-700">27</div>
            <div className="text-sm text-slate-600 font-medium">Actividades</div>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-green-600">9</div>
            <div className="text-sm text-slate-600 font-medium">Logros</div>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-amber-600">4/5</div>
            <div className="text-sm text-slate-600 font-medium">Días buenos</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-sm font-bold text-teal-700 mb-4">
            🌡️ Estado de ánimo semanal
          </h2>
          <div className="flex items-end gap-2 h-20">
            {days.map(({ id, label, mood, achievements }) => (
              <div key={id} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xl">{mood}</span>
                <div
                  className={`w-full rounded-t-lg transition-all ${
                    selectedDay === id ? 'bg-teal-500' : 'bg-teal-200'
                  }`}
                  style={{ height: `${achievements * 12 + 8}px` }}
                />
                <span className="text-xs text-slate-600 font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
