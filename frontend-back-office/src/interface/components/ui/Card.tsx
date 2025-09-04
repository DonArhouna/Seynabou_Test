
import React from "react";

interface CardProps {
  title: React.ReactNode;
  description?: string;
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, description, children }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200">
      <h2 className="text-lg text-black font-semibold mb-2">{title}</h2>
      {description && <p className="text-sm text-gray-600 mb-3">{description}</p>}
      {children}
    </div>
  );
};

export default Card;
