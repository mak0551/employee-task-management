import Modal from "./Modal";
import Button from "./Button";

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
}: Props) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Confirm Delete"
    >
      <p className="mb-5">
        Are you sure you want to delete this record?
      </p>

      <div className="flex justify-end gap-3">

        <Button
          onClick={onClose}
          className="bg-gray-500"
        >
          Cancel
        </Button>

        <Button
          onClick={onConfirm}
          className="bg-red-600 hover:bg-red-700"
        >
          Delete
        </Button>

      </div>
    </Modal>
  );
}