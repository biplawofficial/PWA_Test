import { useState } from "react";
import AddProduct from "./components/AddProducts";
import ProductList from "./components/ProductList";
import "./style.css";

export default function App() {
  const [refresh, setRefresh] = useState(0);

  const reload = () => {
    setRefresh((prev) => prev + 1);
  };

  return (
    <div className="container">
      <h1>📈 Price Tracker</h1>
      <AddProduct onAdd={reload} />
      <ProductList refresh={refresh} />
    </div>
  );
}
