import React, { useEffect, useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useDebounce } from "./hooks/useDebounce";
import SearchBar from "./components/SearchBar";
import ResultsList from "./components/ResultsList";
import Button from "./components/Button";

type Product = {
  id: number;
  title: string;
  price: number;
};

const App: React.FC = () => {
  const [query, setQuery] = useLocalStorage<string>("search", "");
  const debouncedQuery = useDebounce(query, 500);

  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(
            debouncedQuery
          )}`
        );

        const data = await res.json();
        setResults(data.products);
      } catch (error) {
        console.error("API Error:", error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [debouncedQuery]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search Products And Price</h2>

      <SearchBar query={query} setQuery={setQuery} />

      <br />

      <Button
        variant="secondary"
        size="sm"
        onClick={() => setQuery("")}
      >
        Clear
      </Button>

      <br /><br />

      <Button isLoading={loading}>
        {loading ? "Searching..." : "Search Results"}
      </Button>

      <ResultsList results={results} />
    </div>
  );
};

export default App;