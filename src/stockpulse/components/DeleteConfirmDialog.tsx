import { Trash2Icon } from './Icons'

interface DeleteConfirmDialogProps {
  productName: string
  onCancel: () => void
  onConfirm: () => void
}

/** Accessible replacement for window.confirm. */
export default function DeleteConfirmDialog({
  productName,
  onCancel,
  onConfirm
}: DeleteConfirmDialogProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400">
            <Trash2Icon className="h-5 w-5" />
          </div>
          <div>
            <h3
              id="delete-modal-title"
              className="text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              Delete Product?
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              This action will permanently remove <strong>{productName}</strong> from your
              inventory catalog.
            </p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500"
          >
            Delete Item
          </button>
        </div>
      </div>
    </div>
  )
}
