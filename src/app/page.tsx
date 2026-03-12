import Link from 'next/link'

const panels = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    description: 'Gestiona contenidos, noticias y publicaciones',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
    accent: '#3b82f6',
    tag: 'Contenidos',
  },
  {
    href: '/board',
    label: 'Board',
    description: 'Visualiza y organiza tu flujo de trabajo',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
    accent: '#8b5cf6',
    tag: 'Páginas',
  },
  {
    href: '/board/module-creator',
    label: 'Creador de Módulos',
    description: 'Crea, edita y publica módulos reutilizables',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875S10.5 3.089 10.5 4.125c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 0 1-.657.643 48.421 48.421 0 0 1-4.185-.194c-.577-.078-1.158.18-1.397.713a11.97 11.97 0 0 0-.22.559c-.24.637.12 1.313.778 1.434 .322.059.65.114.98.164a.64.64 0 0 1 .551.643v0c0 .355-.186.676-.401.959a1.647 1.647 0 0 0-.349 1.003c0 1.035 1.007 1.875 2.25 1.875s2.25-.84 2.25-1.875c0-.369-.128-.713-.349-1.003-.215-.283-.401-.604-.401-.959v0c0-.372.318-.664.657-.643a48.421 48.421 0 0 1 4.185.194c.577.078 1.158-.18 1.397-.713.086-.228.166-.46.22-.559.24-.637-.12-1.313-.778-1.434a15.89 15.89 0 0 0-.98-.164.64.64 0 0 1-.551-.643Z" />
      </svg>
    ),
    accent: '#10b981',
    tag: 'Módulos',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f1117] flex flex-col items-center justify-center p-8 relative overflow-hidden">

      {/* Background glow blobs */}
      <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-blue-600 opacity-10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-violet-600 opacity-10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl w-full space-y-10">

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs text-slate-400 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
            Sistema activo
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tight">Admin Panel</h1>
          <p className="text-slate-400 text-base">Selecciona un módulo para comenzar</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {panels.map(({ href, label, description, icon, accent, tag }) => (
            <Link
              key={href}
              href={href}
              className="group relative bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-6 transition-all duration-300 overflow-hidden"
            >
              {/* Subtle corner glow on hover */}
              <div
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                style={{ backgroundColor: accent }}
              />

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white"
                style={{ backgroundColor: `${accent}22`, color: accent }}
              >
                {icon}
              </div>

              {/* Tag */}
              <span
                className="text-xs font-semibold uppercase tracking-widest mb-1 block"
                style={{ color: accent }}
              >
                {tag}
              </span>

              <h2 className="text-lg font-bold text-white mb-1">{label}</h2>
              <p className="text-sm text-slate-400 leading-relaxed">{description}</p>

              {/* Arrow */}
              <div className="mt-5 flex items-center gap-1 text-sm font-medium text-slate-500 group-hover:text-white transition-colors">
                Ir al {label}
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-600">Admin Panel v2.0</p>
      </div>
    </main>
  )
}
