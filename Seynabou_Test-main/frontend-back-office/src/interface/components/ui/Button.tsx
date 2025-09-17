import React from "react";

interface ButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean; // ✅ Ajouté
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false, // ✅ Ajouté
}) => {
  const baseStyle =
    "px-4 py-2 rounded-lg font-medium transition shadow disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary:
      "bg-[#389EBF] text-white hover:bg-[#191970] cursor-pointer",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled} // ✅ Utilisé
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
