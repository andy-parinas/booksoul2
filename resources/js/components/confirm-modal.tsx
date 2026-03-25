interface Props {
  open: boolean;
  title?: string;
  message?: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({ open, title = 'Confirm', message = 'Are you sure?', confirmLabel = 'Confirm', onConfirm, onCancel }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 modal-backdrop" onClick={onCancel} />

      <div className="relative z-10 w-full max-w-md bg-panel rec-card rounded-2xl p-6">
        <h3 className="font-display text-lg text-parch mb-2">{title}</h3>
        <p className="text-dust text-sm mb-4">{message}</p>

        <div className="flex gap-3 justify-end">
          <button onClick={onCancel} className="ghost-btn px-4 py-2 rounded-xl border">
            Cancel
          </button>
          <button onClick={onConfirm} className="bg-ember/10 border border-ember/20 text-ember px-4 py-2 rounded-xl">
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
