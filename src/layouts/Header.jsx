import { Link } from "react-router-dom";
import { FaSearch, FaUser, FaShoppingBag } from "react-icons/fa";
import "./Header.css"; // we will create CSS next
import logo from "../assets/cabinetlogo.png"; 

export default function Header() {
  return (
    <header className="header-container">

      {/* LOGO LEFT */}
      <div className="logo">
        <Link to="/">
          <img src={logo} alt="CABINET" />
        </Link>
      </div>

      {/* MENU CENTER */}
      <nav className="nav-menu">
        <Link to="/category/mugs">Mugs</Link>
        <Link to="/category/frames">Frames</Link>
        <Link to="/category/keychains">Keychains</Link>
        <Link to="/category/mousepads">Mouse Pads</Link>
      </nav>

      {/* ICONS RIGHT */}
      <div className="nav-icons">
        <FaSearch />
        <FaUser />
        <FaShoppingBag />
      </div>

    </header>
  );
}
