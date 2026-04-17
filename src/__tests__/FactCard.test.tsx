import { render, screen } from "@testing-library/react";
import FactCard from "../components/FactCard";

// Mock the child component
jest.mock("../components/TimeStamp", () => () => <div data-testid="mock-timestamp" />);

describe("FactCard Component", () => {
  it("renders the fact text and the TimeStamp component", () => {
    const testFact = "Bananaphobia is the fear of bananas.";
    render(<FactCard fact={testFact} />);
    
    expect(screen.getByText(testFact)).toBeInTheDocument();
    expect(screen.getByTestId("mock-timestamp")).toBeInTheDocument();
  });
});