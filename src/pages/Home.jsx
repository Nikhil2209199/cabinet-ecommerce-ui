import "./Home.css";
import productsData from "../data/products";

export default function Home() {
  return (
    <div className="home-container">

      {/* HERO BANNER */}
      <section className="hero-banner">
        <div className="hero-left">
          <h1>Print What You Love</h1>
          <p>Unique Mugs, Frames, Keychains & Mouse Pads – Customized for You!</p>
          <button>Shop Now</button>
        </div>

        <div className="hero-right">
          <img src="/banner.png" alt="Cabinet Banner" />
        </div>
      </section>


      {/* CATEGORY BOXES */}
      <section className="category-section">
        <h2 className="section-title">Shop By Category</h2>

        <div className="category-grid">

          <div className="category-card">
            <img src="/mugs.png" alt="Mugs" />
            <p>Mugs</p>
          </div>

          <div className="category-card">
            <img src="/frames.png" alt="Frames" />
            <p>Frames</p>
          </div>

          <div className="category-card">
            <img src="/keychain.png" alt="Keychains" />
            <p>Keychains</p>
          </div>

          <div className="category-card">
            <img src="/mousepad.png" alt="Mousepad" />
            <p>Mouse Pads</p>
          </div>

        </div>
      </section>


      {/* FEATURED PRODUCTS SECTION */}
      <section className="featured-section">
        <h2 className="section-title">Featured Products</h2>

        <div className="product-grid">
          {productsData.map((p) => (
            <div className="product-card" key={p.id}>
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <p>₹{p.price}</p>
              <button>View Product</button>
            </div>
          ))}
        </div>
      </section>


      {/* USP ICON BAR */}
      <section className="usp-bar">

        <div className="usp-item">
          <img src="/icons/shipping.png" alt="" />
          <p>Free Pan India Shipping</p>
        </div>

        <div className="usp-item">
          <img src="/icons/secure.png" alt="" />
          <p>Secure Payments</p>
        </div>

        <div className="usp-item">
          <img src="/icons/support.png" alt="" />
          <p>24/7 Customer Support</p>
        </div>

        <div className="usp-item">
          <img src="/icons/protection.png" alt="" />
          <p>Shopping Protection</p>
        </div>
      </section>

    </div>
  );
}
