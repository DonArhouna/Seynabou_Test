import React from "react";

interface ErrorMessageProps {
  children: React.ReactNode;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ children }) => {
  return (
    <div className="px-4 py-2 rounded bg-red-100 text-red-800 font-medium">
      {children}
    </div>
  );
};

export default ErrorMessage;
