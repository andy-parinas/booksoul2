interface Props {
    open: boolean;
    title?: string;
    message?: string;
    confirmLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function ConfirmModal({
    open,
    title = 'Confirm',
    message = 'Are you sure?',
    confirmLabel = 'Confirm',
    onConfirm,
    onCancel,
}: Props) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="modal-backdrop fixed inset-0" onClick={onCancel} />

            <div className="rec-card relative z-10 w-full max-w-md rounded-2xl bg-panel p-6">
                <h3 className="mb-2 font-display text-lg text-parch">
                    {title}
                </h3>
                <p className="mb-4 text-sm text-dust">{message}</p>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={onCancel}
                        className="ghost-btn rounded-xl border px-4 py-2"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="rounded-xl border border-ember/20 bg-ember/10 px-4 py-2 text-ember"
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}
