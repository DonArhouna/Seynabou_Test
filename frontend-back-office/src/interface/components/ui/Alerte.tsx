import React from "react";

interface AlertProps {
  type?: "success" | "warning" | "error" | "info";
  message: string;
}

const Alert: React.FC<AlertProps> = ({ type = "info", message }) => {
  const colors = {
    success: "bg-green-100 text-green-800 border-green-300",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-300",
    error: "bg-red-100 text-red-800 border-red-300",
    info: "bg-blue-100 text-blue-800 border-blue-300",
  };

  return (
    <div className={`border px-4 py-2 rounded-lg ${colors[type]}`}>
      {message}
    </div>
  );
};

export default Alert;
