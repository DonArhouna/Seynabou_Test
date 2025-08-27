import React from "react";

interface InputFieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  type = "text",
  placeholder,
  required,
  name,
  value,
  onChange
}) => {
  return (
    <div className="flex flex-col">
      <label className="text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        required={required}
        name={name}
        value={value}
        onChange={onChange}
        className="w-[482px] h-[56px] border border-gray-300 rounded-md px-4 text-gray-700 
             focus:ring-2 focus:ring-[#389EBF]/30 focus:outline-none"
      />
    </div>
  );
};

export default InputField;
