import React from "react";

interface Props {
  label: string;
  name: string;
  options: string[];
  register: any;
  error?: string;
  validation?: object;
}

const CustomSelect = ({
  label,
  name,
  options,
  register,
  error,
  validation = {},
}: Props) => (
  <label>
    {label}
    <select {...register(name, validation)}>
      <option value="">Select {label.toLowerCase()}</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
    {error && <span className="error">{error}</span>}
  </label>
);

export default CustomSelect;
