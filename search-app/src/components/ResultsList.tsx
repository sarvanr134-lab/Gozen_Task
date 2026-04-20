import React from "react";

type Product = {
  id: number;
  title: string;
  price: number;
};

type Props = {
  results: Product[];
};

const ResultsList: React.FC<Props> = ({ results }) => {
  if (results.length === 0) return <p>No results found</p>;

  return (
    <ul>
      {results.map((item) => (
        <li key={item.id}>
          {item.title} - ₹{item.price}
        </li>
      ))}
    </ul>
  );
};

export default React.memo(ResultsList);