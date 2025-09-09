import React from "react";
import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, it, expect } from "vitest";
import CustomInput from "../CustomInput";

const Wrapper = (props: any) => {
  const { register } = useForm();
  return <CustomInput {...props} register={register} />;
};

describe("CustomInput", () => {
  it("renders the input with label", () => {
    render(<Wrapper label="Age" name="age" />);
    expect(screen.getByLabelText("Age")).toBeInTheDocument();
  });

  it("renders with default type 'text'", () => {
    render(<Wrapper label="Name" name="name" />);
    const input = screen.getByLabelText("Name");
    expect(input).toHaveAttribute("type", "text");
  });

  it("renders with provided type and step", () => {
    render(<Wrapper label="Amount" name="amount" type="number" step="0.01" />);
    const input = screen.getByLabelText("Amount");
    expect(input).toHaveAttribute("type", "number");
    expect(input).toHaveAttribute("step", "0.01");
  });

  it("displays error message when error prop is passed", () => {
    render(<Wrapper label="Email" name="email" error="Email is required" />);
    expect(screen.getByText("Email is required")).toBeInTheDocument();
  });
});
