import React, { useEffect, useState } from "react";

interface ConfirmationToastProps {
  type: "success" | "error" | "info" | "warning";
  message: string;
  onClose: () => void;
  duration?: number; // Auto-dismiss duration in milliseconds
}

const ConfirmationToast: React.FC<ConfirmationToastProps> = ({
  type,
  message,
  onClose,
  duration = 5000,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300); // Allow fade-out animation
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const colors = {
    success: {
      bg: "bg-green-100",
      border: "border-green-300",
      text: "text-green-800",
      icon: "✅",
    },
    error: {
      bg: "bg-red-100",
      border: "border-red-300",
      text: "text-red-800",
      icon: "❌",
    },
    info: {
      bg: "bg-blue-100",
      border: "border-blue-300",
      text: "text-blue-800",
      icon: "ℹ️",
    },
    warning: {
      bg: "bg-yellow-100",
      border: "border-yellow-300",
      text: "text-yellow-800",
      icon: "⚠️",
    },
  };

  const colorScheme = colors[type];

  return (
    <div
      className={`fixed top-4 right-4 z-50 max-w-sm w-full transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
      }`}
    >
      <div
        className={`border px-4 py-3 rounded-lg shadow-lg ${colorScheme.bg} ${colorScheme.border} ${colorScheme.text} font-medium flex items-center gap-3`}
      >
        <span className="text-lg">{colorScheme.icon}</span>
        <span className="flex-1">{message}</span>
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
          }}
          className="text-gray-500 hover:text-gray-700 transition-colors"
          aria-label="Fermer"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default ConfirmationToast;
