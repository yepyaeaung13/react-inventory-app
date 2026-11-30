import { Code2Icon } from './Icons'

type CalloutPosition = 'top-right' | 'top-left' | 'bottom-right'

interface SpecCalloutProps {
  enabled: boolean
  name: string
  detail: string
  position?: CalloutPosition
}

const POSITION_CLASSES: Record<CalloutPosition, string> = {
  'top-right': '-top-2.5 right-3',
  'top-left': '-top-2.5 left-3',
  'bottom-right': '-bottom-2.5 right-3'
}

/**
 * Teaching aid: highlights component boundaries and state ownership
 * when the instructor toggles "Inspect Component Specs".
 */
export default function SpecCallout({
  enabled,
  name,
  detail,
  position = 'top-right'
}: SpecCalloutProps) {
  if (!enabled) return null

  return (
    <div
      className={`pointer-events-none absolute ${POSITION_CLASSES[position]} z-20 flex items-center gap-1.5 rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-mono font-medium text-white shadow-md ring-2 ring-white dark:ring-slate-900`}
    >
      <Code2Icon className="h-3 w-3 shrink-0" />
      <span>{name}</span>
      {detail && (
        <span className="hidden sm:inline text-indigo-200 border-l border-indigo-400/50 pl-1.5">
          {detail}
        </span>
      )}
    </div>
  )
}
