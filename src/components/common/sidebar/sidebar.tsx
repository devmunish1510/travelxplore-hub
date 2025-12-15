"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./sidebar.css";

const MENU = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Dashboard", path: "/dashboard" },
  { label: "Blog", path: "/blogs" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-main">TRAVEL</span>
        <span className="logo-sub">Explorer Hub</span>
      </div>

      <nav className="sidebar-nav">
        {MENU.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`sidebar-link ${
              pathname === item.path ? "active" : ""
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
