import { useState } from "react";
import ProductList from "./components/ProductList";

function App() {
  const [showProducts, setShowProducts] = useState(false);
  const [name, setName] = useState("");

  function toggleProducts() {
    setShowProducts((visible) => !visible);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Product Dashboard</h1>

      <button onClick={toggleProducts}>
        {showProducts ? "Hide Products" : "Show Products"}
      </button>

      <br /><br />

      <label htmlFor="name">Your name</label>
      <input
        id="name"
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>Hello, {name}</p>

      {showProducts && <ProductList />}
    </div>
  );
}

export default App;

