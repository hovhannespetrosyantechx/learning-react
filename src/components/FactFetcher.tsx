import { useEffect, useState } from "react";
import FactCard from "./FactCard";

function FactFetcher() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [fact, setFact] = useState<string | null>(null);

  async function fetchRandomFact() {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(
        "https://uselessfacts.jsph.pl/api/v2/facts/random"
      );
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = await response.json();
      setFact(data.text);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchRandomFact();
  }, []);

  return (
    <div className="fact-fetcher">
      <button className="fetch-button" onClick={fetchRandomFact}>
        Get Random Fact
      </button>
      {isLoading && <p className="status-text">Loading...</p>}
      {error && <p className="error-text">{error}</p>}
      {fact && !isLoading && <FactCard fact={fact} />}
    </div>
  );
}

export default FactFetcher;