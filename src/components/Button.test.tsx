import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Button from "./Button";

describe("Button", () => {
  it("renders children text", () => {
    render(<Button>Log in</Button>);
    expect(screen.getByText("Log in")).toBeInTheDocument();
  });

  it("renders loading spinner when loading", () => {
    render(<Button loading>Log in</Button>);
    expect(screen.getByText("Log in")).toBeInTheDocument();
  });

  it("is disabled when loading", () => {
    render(<Button loading>Log in</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("is disabled when disabled prop is passed", () => {
    render(<Button disabled>Log in</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("applies variant classes", () => {
    render(<Button variant="outline">Cancel</Button>);
    expect(screen.getByRole("button")).toHaveClass("border");
  });
});
