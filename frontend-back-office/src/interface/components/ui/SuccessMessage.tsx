import React from "react";

interface SuccessMessageProps {
  children: React.ReactNode;
}

const SuccessMessage: React.FC<SuccessMessageProps> = ({ children }) => {
  return (
    <div className="px-4 py-2 rounded bg-green-100 text-green-800 font-medium">
      {children}
    </div>
  );
};

export default SuccessMessage;
