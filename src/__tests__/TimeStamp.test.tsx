import { render, screen } from "@testing-library/react";
import { getTime } from "../utils/getTime";
import TimeStamp from "../components/TimeStamp";

// Mock the external utility function
jest.mock("../utils/getTime", () => ({
  getTime: jest.fn(),
}));

describe("TimeStamp Component", () => {
  it("renders the current time from getTime utility", () => {
    (getTime as jest.Mock).mockReturnValue("14:30:00");
    
    render(<TimeStamp />);
    
    expect(screen.getByText("Fetched at: 14:30:00")).toBeInTheDocument();
  });
});