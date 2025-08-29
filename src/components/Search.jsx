import { useState } from "react";

export default function Search() {
  const names = ["Rahul", "Sneha", "Arjun", "Meera", "Ankit"];
  const [search, setSearch] = useState("");

  const filteredNames = names.filter((name) =>
    name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input
        type="text"
        placeholder="Search name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredNames.length > 0 ? (
          filteredNames.map((name, i) => <li key={i}>{name}</li>)
        ) : (
          <li>No results found</li>
        )}
      </ul>
    </>
  );
}
