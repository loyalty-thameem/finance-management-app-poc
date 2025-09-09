import React from "react";

interface Props {
  label: string;
  name: string;
  register: any;
  accept?: string;
}

const CustomFileInput= ({ label, name, register, accept = "image/*" }:Props) => (
  <label>
    {label}
    <input type="file" accept={accept} {...register(name)} />
  </label>
);

export default CustomFileInput;
