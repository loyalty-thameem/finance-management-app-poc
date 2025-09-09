import React from "react";

interface Props {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const CustomMonthPicker = ({ label, value, onChange }: Props) => (
  <label>
    {label}
    <input type="month" value={value} onChange={onChange} />
  </label>
);

export default CustomMonthPicker;
