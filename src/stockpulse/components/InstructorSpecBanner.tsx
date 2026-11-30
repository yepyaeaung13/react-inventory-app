import { SparklesIcon } from './Icons'

/** Explains the purple boundary badges while "Inspect Component Specs" is active. */
export default function InstructorSpecBanner({ darkMode }: { darkMode: boolean }) {
  return (
    <div className="border-b border-indigo-200 bg-indigo-50/90 px-4 py-2.5 text-xs text-indigo-950 dark:border-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-200">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium">
          <SparklesIcon className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <span>
            <strong>Instructor Architecture Mode Active:</strong> Purple badges highlight
            React state ownership,{' '}
            <code className="rounded bg-indigo-100 px-1 py-0.5 font-mono dark:bg-indigo-900">
              useMemo
            </code>{' '}
            derived metrics, and Tailwind CSS v4 component variants.
          </span>
        </div>
        <span className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300">
          Theme: {darkMode ? 'dark (slate-950 / slate-900)' : 'light (stone-50 / white)'}
        </span>
      </div>
    </div>
  )
}
