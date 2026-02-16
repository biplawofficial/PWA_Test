import { useState } from "react";

export default function AddProduct({ onAdd }) {
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const handleAdd = async () => {
    if (!url || !name) {
      alert("Please enter both a name and a URL.");
      return;
    }

    await fetch("http://localhost:8000/track", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ url, name })
    });

    setUrl("");
    onAdd();
  };

  return (
    <div className="card">
      <h3>Add Product</h3>
      <div style={{ display: "flex", gap: "10px", paddingBottom: "10px" }}>
        <input
          type="text"
          placeholder="Product Name (Required)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ flex: 1 }}
        />
        <input
          type="text"
          placeholder="Product URL (Required)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{ flex: 2 }}
        />
        <button onClick={handleAdd}>Track</button>
      </div>
    </div>
  );
}
