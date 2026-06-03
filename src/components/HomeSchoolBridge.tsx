import { Home, MessageCircle, Send } from 'lucide-react'

export default function HomeSchoolBridge() {
  return (
    <div className="bg-rose-50 rounded-2xl p-5 shadow-sm border border-rose-100">
      <div className="flex items-center gap-2 mb-3">
        <Home className="w-4 h-4 text-rose-400" />
        <span className="text-rose-300 font-bold">·</span>
        <MessageCircle className="w-4 h-4 text-rose-400" />
        <h2 className="text-sm font-bold text-rose-700 ml-1">
          El Puente Casa-Escuela
        </h2>
      </div>

      <div className="bg-white rounded-xl p-3 mb-3 border border-rose-100">
        <p className="text-sm text-rose-600 leading-relaxed">
          Familia, ¿qué sonido o textura nueva ha captado la atención de Adrián
          este fin de semana?{' '}
          <span className="font-semibold">
            ¡Contadnos para prepararlo en el aula el lunes!
          </span>
        </p>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          disabled
          placeholder="Escribe tu respuesta aquí..."
          className="flex-1 text-sm bg-white border border-rose-200 rounded-xl px-3 py-2 text-slate-400 placeholder:text-slate-300 cursor-not-allowed"
        />
        <button
          disabled
          className="bg-rose-300 text-white rounded-xl px-3 py-2 cursor-not-allowed opacity-70 flex items-center gap-1 shrink-0"
          aria-label="Enviar"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
