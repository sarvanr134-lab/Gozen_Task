import React from "react";

type Props = {
  query: string;
  setQuery: (value: string) => void;
};

const SearchBar: React.FC<Props> = ({ query, setQuery }) => {
  return (
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search..."
      style={{ padding: "10px", width: "300px", marginBottom: "10px" }}
    />
  );
};

export default SearchBar;