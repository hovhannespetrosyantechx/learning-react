import { render, screen } from "@testing-library/react";
import Title from "../components/Title";

describe("Title Component", () => {
  it("renders the text passed as a prop", () => {
    render(<Title text="Random Useless Facts" />);
    
    const headingElement = screen.getByRole("heading", { level: 1 });
    expect(headingElement).toBeInTheDocument();
    expect(headingElement).toHaveTextContent("Random Useless Facts");
  });
});