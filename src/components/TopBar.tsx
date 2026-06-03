import { Bell } from 'lucide-react'

interface Props {
  title: string
}

export default function TopBar({ title }: Props) {
  return (
    <header className="shrink-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
      <h1 className="text-base font-bold text-slate-700">{title}</h1>
      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-400 font-medium">Martes, 3 de junio de 2025</span>
        <button className="relative p-1.5 rounded-full hover:bg-slate-50 transition-colors">
          <Bell className="w-5 h-5 text-slate-400" strokeWidth={1.5} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-rose-400 rounded-full border-2 border-white" />
        </button>
      </div>
    </header>
  )
}
