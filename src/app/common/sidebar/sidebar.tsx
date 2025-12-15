"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./sidebar.css";

const MENU = [
  { label: "Home", path: "/" },
  { label: "About", path: "/aboutPage" },
  { label: "Dashboard", path: "/dashboard" },
  { label: "Blogs", path: "/blogs" },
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
        {MENU.map((item) => {
          const isActive =
            item.path === "/"
              ? pathname === "/"
              : pathname === item.path ||
                pathname.startsWith(item.path + "/");

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`sidebar-link ${isActive ? "active" : ""}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
