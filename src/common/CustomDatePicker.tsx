import React from "react";

interface Props {
  label: string;
  name: string;
  register: any;
  error?: string;
  validation?: object;
}

const CustomDatePicker = ({
  label,
  name,
  register,
  error,
  validation = {},
}: Props) => (
  <label>
    {label}
    <input type="date" {...register(name, validation)} />
    {error && <span className="error">{error}</span>}
  </label>
);

export default CustomDatePicker;
