import React, { useState } from "react";
import { Input } from "tabler-react-2";

export const SearchBar = ({
  onSearch,
  label = "Search by name or email",
  placeholder = "Ex: Edward Fesser",
  initialValue = "", // new: lets a page start the box with remembered text
}) => {
  const [query, setQuery] = useState(initialValue); // changed from useState("")

  const handleChange = (value) => {
    setQuery(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <Input
        label={label}
        placeholder = {placeholder}
        value={query}
        onChange={handleChange}
        style={{
          width: "100%",
          maxWidth: "300px",
          fontSize: "1rem",
        }}
      />
    </div>
  );
};