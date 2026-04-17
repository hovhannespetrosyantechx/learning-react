import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import FactFetcher from "../components/FactFetcher";

// Mock FactCard to isolate the fetcher logic
jest.mock("../components/FactCard", () => ({ fact }: { fact: string }) => (
  <div data-testid="fact-card">{fact}</div>
));

describe("FactFetcher Component", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("fetches and displays a fact on initial mount", async () => {
    const mockData = { text: "Initial mount fact." };
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => mockData,
    });

    render(<FactFetcher />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByTestId("fact-card")).toHaveTextContent(mockData.text);
    });
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
  });

  it("fetches a new fact when the button is clicked", async () => {
    const mockFact1 = { text: "Fact 1" };
    const mockFact2 = { text: "Fact 2" };

    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({ ok: true, json: async () => mockFact1 })
      .mockResolvedValueOnce({ ok: true, json: async () => mockFact2 });

    render(<FactFetcher />);

    await waitFor(() => {
      expect(screen.getByTestId("fact-card")).toHaveTextContent("Fact 1");
    });

    fireEvent.click(screen.getByRole("button", { name: /get random fact/i }));

    await waitFor(() => {
      expect(screen.getByTestId("fact-card")).toHaveTextContent("Fact 2");
    });
  });

  it("displays an error message when the response is not ok", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 404,
    });

    render(<FactFetcher />);

    await waitFor(() => {
      expect(screen.getByText("Request failed with status 404")).toBeInTheDocument();
    });
  });

  it("displays an error message when the fetch throws a network exception", async () => {
    (global.fetch as jest.Mock).mockRejectedValue(new Error("Network connection lost"));

    render(<FactFetcher />);

    await waitFor(() => {
      expect(screen.getByText("Network connection lost")).toBeInTheDocument();
    });
  });
});