import Link from "next/link";
import '../../styles/home.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <span className="nav-logo-main">TRAVEL</span>
        <span className="nav-logo-sub">Explorer Hub</span>
      </div>

      <ul className="nav-menu">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/services">Services</Link></li>
        <li><Link href="/dashboard">Dashboard</Link></li>
        <li><Link href="/blog">Blog</Link></li>
      </ul>
    </nav>
  );
}
