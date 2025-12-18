import { Dialog } from "@headlessui/react";

export default function ConfirmDeleteModal({ onConfirm, onCancel }) {
  return (
    <Dialog open={true} onClose={onCancel} className="relative z-50">
      <div className="fixed inset-0 bg-black/40" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-sm bg-white rounded p-6 space-y-4">
          <Dialog.Title className="text-lg font-bold text-red-600">
             Confirm Deletion
          </Dialog.Title>

          <p className="text-gray-700">
            Are you sure you want to delete this post?
          </p>

          <div className="flex justify-end gap-2">
            <button
              onClick={onCancel}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>

            <button
              onClick={onConfirm}
              className="px-4 py-2 bg-red-600 text-white rounded"
            >
              delete
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
