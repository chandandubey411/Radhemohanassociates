import { useEffect } from "react";

export default function Toast({ show = false, onClose, children, duration = 3000 }) {
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(t);
  }, [show, onClose, duration]);

  if (!show) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-6 bottom-6 z-50 bg-navy text-white px-4 py-3 rounded-lg shadow"
    >
      {children}
    </div>
  );
}
