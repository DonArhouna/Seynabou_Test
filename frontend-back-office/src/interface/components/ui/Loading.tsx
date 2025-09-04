import React from "react";

interface LoadingProps {
  message?: string;
  size?: "small" | "medium" | "large";
}

const Loading: React.FC<LoadingProps> = ({ message = "Chargement...", size = "medium" }) => {
  const spinnerSize = {
    small: "w-8 h-8 border-4",
    medium: "w-12 h-12 border-4",
    large: "w-16 h-16 border-8",
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-4 p-6 bg-white rounded-xl shadow-lg">
        <div
          className={`animate-spin rounded-full border-t-blue-500 border-b-gray-200 border-solid ${spinnerSize[size]}`}
        ></div>
        <p className="text-gray-700 font-medium">{message}</p>
      </div>
    </div>
  );
};

export default Loading;
