import { Link, NavLink } from "react-router";

interface NavItem {
  path: string;
  label: string;
}

const navItems: NavItem[] = [
  { path: "/", label: "Home" },
  { path: "/generator", label: "Generator" },
];

const linkStyles = "text-lg";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-green-300">
      <Link to="/" className="text-xl font-medium">
        CatFactory
      </Link>

      <nav className="flex items-center gap-4">
        {navItems.map(({ path, label }) => (
          <NavLink
            key={path}
            to={path}
            end
            className={({ isActive }) =>
              `${isActive ? "underline" : ""} ${linkStyles}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
