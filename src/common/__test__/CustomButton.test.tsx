import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import CustomButton from "../CustomButton"; 

describe("CustomButton", () => {
  it("renders with the correct label", () => {
    render(<CustomButton label="Click Me" />);
    expect(screen.getByRole("button")).toHaveTextContent("Click Me");
  });

  it("calls onClick when clicked", () => {
    const handleClick = vi.fn();
    render(<CustomButton label="Click Me" onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("applies the correct variant class", () => {
    render(<CustomButton label="Primary" variant="primary" />);
    expect(screen.getByRole("button")).toHaveClass("custom-button--primary");
  });

  it("is disabled when the disabled prop is true", () => {
    render(<CustomButton label="Disabled" disabled />);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("uses the correct type attribute", () => {
    render(<CustomButton label="Submit" type="submit" />);
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  it("applies additional className", () => {
    render(<CustomButton label="Styled" className="extra-class" />);
    expect(screen.getByRole("button")).toHaveClass("extra-class");
  });
});
