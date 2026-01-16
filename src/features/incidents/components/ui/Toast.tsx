type ToastProps = {
  message: string;
};

const Toast = ({ message }: ToastProps) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 shadow-lg"
    >
      {message}
    </div>
  );
};

export default Toast;
