import * as React from "react";

type ToastApi = {
  toast: string | null;
  showToast: (message: string) => void;
  clearToast: () => void;
};

export const useToast = (durationMs = 3000): ToastApi => {
  const [toast, setToast] = React.useState<string | null>(null);

  const showToast = React.useCallback((message: string) => {
    setToast(message);
  }, []);

  const clearToast = React.useCallback(() => {
    setToast(null);
  }, []);

  React.useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), durationMs);
    return () => window.clearTimeout(t);
  }, [toast, durationMs]);

  return { toast, showToast, clearToast };
};
