export default function StatusModal({
  open,
  onClose,
  title,
  message,
  buttonText = "Go back to dashboard",
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-md rounded-xl bg-slate-900 p-6 text-center shadow-lg">
        {/* Icon */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-600">
          <svg
            className="h-7 w-7 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold text-white">{title}</h2>

        {/* Message */}
        <p className="mt-2 text-sm text-gray-400">{message}</p>

        {/* Button */}
        <button
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-indigo-600 py-3 font-medium text-white hover:bg-indigo-500 transition"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
