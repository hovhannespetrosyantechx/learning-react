import { render, screen } from "@testing-library/react";
import Content from "../components/Content";

jest.mock("../components/FactFetcher", () => () => <div data-testid="mock-fact-fetcher" />);

describe("Content Component", () => {
  it("renders the FactFetcher component inside main", () => {
    render(<Content />);
    
    expect(screen.getByRole("main")).toHaveClass("content");
    expect(screen.getByTestId("mock-fact-fetcher")).toBeInTheDocument();
  });
});
