import { useState } from "react";
import ProductList from "./components/ProductList";

function App() {
  const [showProducts, setShowProducts] = useState(false);
  const [name, setName] = useState("");

  function toggleProducts() {
    setShowProducts((visible) => !visible);
  }

  return (
    <main style={{ maxWidth: "640px", margin: "0 auto", padding: "20px" }}>
      <h1>React Product Dashboard</h1>

      <button type="button" aria-expanded={showProducts} onClick={toggleProducts}>
        {showProducts ? "Hide Products" : "Show Products"}
      </button>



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
    </main>
  );
}

export default App;


