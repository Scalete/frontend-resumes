import { CircleAlert, X } from "lucide-react";

type Props = {
  message: string;
  onClose: () => void;
};

export default function ErrorMessage({ message, onClose }: Props) {
  return (
    <div
      className="absolute top-4 inset-x-4 mx-auto max-w-lg z-50 bg-red-950/90 border border-red-800 rounded-lg p-4 flex items-center gap-3"
      role="alert"
    >
      <CircleAlert className="size-5 text-red-200 shrink-0" />

      <p className="text-red-200 min-w-0 flex-1 text-sm">{message}</p>

      <button
        type="button"
        className="cursor-pointer shrink-0 text-red-200 hover:text-white transition-colors"
        aria-label="Dismiss error"
        onClick={onClose}
      >
        <X className="size-5" />
      </button>
    </div>
  );
}
