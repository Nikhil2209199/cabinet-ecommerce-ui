import "./Footer.css";

export default function Footer() {
  return (
    <footer className="cab-footer">
      
      {/* CMYK Color Strip */}
      <div className="cmyk-bar"></div>

      <div className="footer-content">

        {/* Brand */}
        <div className="footer-brand">
          <h2>CABINET</h2>
          <p className="tagline">The Perfect Print On Demand Shop</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Shop</h3>
          <ul>
            <li><a href="#">Mugs</a></li>
            <li><a href="#">Frames</a></li>
            <li><a href="#">Keychains</a></li>
            <li><a href="#">Mouse Pads</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Shipping Policy</a></li>
            <li><a href="#">Return & Refund Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        {/* CONTACT SECTION */}
        <div className="footer-section contact-section">
          <h3>Contact</h3>
          <p>603, Moreshwar Kunj,<br />
             Sector 18, Plot 77,<br />
             Kamothe, Navi Mumbai - 410209
          </p>

          <p><strong>Phone:</strong> <a href="tel:8828176046">8828176046</a></p>
          <p><strong>Email:</strong> <a href="mailto:info@cabinet.com">info@cabinet.com</a></p>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        © 2025 CABINET. All Rights Reserved.
      </div>

    </footer>
  );
}
