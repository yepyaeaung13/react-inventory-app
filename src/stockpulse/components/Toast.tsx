import { CheckCircle2Icon } from './Icons'

/** Transient feedback banner; rendered only while the container has a message. */
export default function Toast({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg dark:border-slate-700 dark:bg-indigo-600"
    >
      <CheckCircle2Icon className="h-4 w-4 text-emerald-400 dark:text-white" />
      <span>{message}</span>
    </div>
  )
}
