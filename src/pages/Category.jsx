import { useParams } from "react-router-dom";

// Import all category data
import mugs from "../data/mugs";
// import keychains from "../data/keychains";
// import frames from "../data/frames";
// import mousepads from "../data/mousepads";

import ProductCard from "../components/ProductCard";
import "./Category.css";

export default function Category() {
  const { categoryName } = useParams();

  let products = [];

  // Load data based on what user clicked
  if (categoryName === "mugs") products = mugs;
//   if (categoryName === "keychains") products = keychains;
//   if (categoryName === "frames") products = frames;
//   if (categoryName === "mousepads") products = mousepads;

  return (
    <div className="category-page">
      <h2 className="title">{categoryName.toUpperCase()}</h2>

      <div className="category-grid">
        {products.map((p) => (
          <ProductCard product={p} key={p.id} />
        ))}
      </div>

      {products.length === 0 && <p>No products available.</p>}
    </div>
  );
}
