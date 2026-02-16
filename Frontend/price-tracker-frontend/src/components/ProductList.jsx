import { useEffect, useState } from "react";

export default function ProductList({ refresh }) {
  const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    const res = await fetch("http://localhost:8000/prices");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, [refresh]);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    
    await fetch(`http://localhost:8000/product/${id}`, {
      method: "DELETE",
    });
    loadProducts();
  };

  return (
    <div>
      <h3>Tracked Products</h3>

      {products.map((p) => (
        <div className="card" key={p.id}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <p><b>{p.name || p.url}</b></p>
            <button onClick={() => handleDelete(p.id)} style={{ background: "red", color: "white", border: "none" }}>Delete</button>
          </div>

          <ul>
            {p.prices.map((pr, i) => (
              <li key={i}>
                ₹{pr.price} - {new Date(pr.timestamp).toLocaleString()}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
