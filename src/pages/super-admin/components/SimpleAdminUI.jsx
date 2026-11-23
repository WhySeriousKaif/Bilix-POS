export const PageHeader = ({ title, description, children }) => (
  <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <h1 className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">{title}</h1>
      <p className="mt-1 text-slate-500 dark:text-slate-400">{description}</p>
    </div>
    {children && <div className="flex gap-2">{children}</div>}
  </header>
)

export const Panel = ({ title, children }) => (
  <section className="rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900">
    {title && <h2 className="border-b border-slate-100 px-5 py-4 text-lg font-bold dark:border-white/10">{title}</h2>}
    <div className="p-5">{children}</div>
  </section>
)

export const Button = ({ variant = 'primary', className = '', children, ...props }) => {
  const colors = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200',
    success: 'bg-emerald-600 text-white hover:bg-emerald-700',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  }
  return <button {...props} className={`inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold disabled:opacity-50 ${colors[variant]} ${className}`}>{children}</button>
}

export const Loading = () => <p className="py-12 text-center text-slate-500">Loading…</p>
export const Empty = ({ children }) => <p className="py-12 text-center text-slate-500">{children}</p>

export const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4" onClick={onClose}>
    <section className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900" onClick={(event) => event.stopPropagation()}>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
        <button type="button" onClick={onClose} className="rounded-full bg-slate-100 px-3 py-1.5 text-xl dark:bg-white/10" aria-label="Close">×</button>
      </div>
      {children}
    </section>
  </div>
)

export const Field = ({ label, ...props }) => (
  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
    {label}
    <input {...props} className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-blue-500 dark:border-white/15 dark:bg-slate-950 dark:text-white" />
  </label>
)

export const tableClass = 'w-full text-left text-sm'
export const headClass = 'border-b border-slate-200 text-slate-500 dark:border-white/10'
export const rowClass = 'border-b border-slate-100 last:border-0 dark:border-white/10'
export const cellClass = 'px-3 py-3'
