import { useEffect, useState } from "react";
import { getTime } from "../utils/getTime"

function FactFetcher() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<string | null>(null);

  async function fetchRandomFact() {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(
        "https://uselessfacts.jsph.pl/api/v2/facts/random",
      );
      const data = await response.json() ;

      if (!response.ok) {
        throw new data.message;
      }

      setData(data.text);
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
    <div>
      <button onClick={fetchRandomFact}>Get Random Fact</button>
      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {data && <p>{data} {getTime()}</p> }

    </div>
  );
}
export default FactFetcher;
