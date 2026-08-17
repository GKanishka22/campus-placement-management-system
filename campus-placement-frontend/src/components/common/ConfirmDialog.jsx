import Modal from './Modal';
import PrimaryButton from './PrimaryButton';

const ConfirmDialog = ({ title, message, confirmLabel = 'Confirm', onConfirm, onCancel, isLoading }) => {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="text-sm text-slate-600 mb-5">{message}</p>
      <div className="flex gap-3">
        <PrimaryButton
          onClick={onConfirm}
          isLoading={isLoading}
          className="bg-danger hover:bg-danger/90 w-auto px-5"
        >
          {confirmLabel}
        </PrimaryButton>
        <button
          onClick={onCancel}
          className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-ink hover:bg-paper-dim transition-colors"
        >
          Cancel
        </button>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
