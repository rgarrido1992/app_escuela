import { Sailboat, Bell } from 'lucide-react'

export default function TopBar() {
  return (
    <header className="shrink-0 bg-white/95 backdrop-blur-md border-b border-teal-100/60 px-4 py-3 flex items-center justify-between z-10">
      <div className="flex items-center gap-2">
        <div className="bg-teal-100 p-1.5 rounded-full">
          <Sailboat className="w-4 h-4 text-teal-500" strokeWidth={1.5} />
        </div>
        <div>
          <p className="text-[9px] font-semibold text-teal-400 uppercase tracking-widest leading-none mb-0.5">
            Bitácora
          </p>
          <p className="text-sm font-bold text-teal-800 leading-none">
            Diario de Adrián
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-slate-400 font-medium">Mar, 3 jun</span>
        <button className="relative p-1">
          <Bell className="w-5 h-5 text-slate-400" strokeWidth={1.5} />
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-rose-400 rounded-full border border-white" />
        </button>
        <div className="w-8 h-8 rounded-full bg-orange-100 border-2 border-orange-200 flex items-center justify-center text-lg select-none">
          🐣
        </div>
      </div>
    </header>
  )
}
