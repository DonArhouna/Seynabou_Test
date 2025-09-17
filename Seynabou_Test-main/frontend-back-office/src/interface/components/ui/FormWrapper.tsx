import React from "react";

interface FormWrapperProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  maxWidth?: string;
  showHeader?: boolean;
}

const FormWrapper: React.FC<FormWrapperProps> = ({
  title,
  children,
  className = "",
  maxWidth = "max-w-4xl",
  showHeader = true
}) => {
  return (
    <div className={`${maxWidth} mx-auto bg-white rounded-lg shadow-md p-6 max-h-[80vh] overflow-y-auto ${className}`}>
      {showHeader && (
        <div className="bg-blue-100 rounded-t-lg px-6 py-4 mb-6">
          <h1 className="text-xl font-bold text-blue-700 text-center">{title}</h1>
        </div>
      )}
      <form className="space-y-6">
        {children}
      </form>
    </div>
  );
};

export default FormWrapper;
