import { Sailboat } from 'lucide-react'

export default function Header() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
      <div className="bg-teal-100 p-3 rounded-full shrink-0">
        <Sailboat className="w-7 h-7 text-teal-500" strokeWidth={1.5} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-teal-400 uppercase tracking-widest mb-0.5">
          Bitácora
        </p>
        <h1 className="text-base font-bold text-teal-800 leading-tight">
          Diario de Descubrimientos<br />de Adrián
        </h1>
      </div>
      <div className="w-14 h-14 rounded-full bg-orange-100 border-2 border-orange-200 flex items-center justify-center text-3xl shrink-0 shadow-sm select-none">
        🐣
      </div>
    </div>
  )
}
