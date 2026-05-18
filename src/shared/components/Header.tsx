import { NavLink } from "react-router";

export default function Header() {
  return (
    <header>
      <nav>
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/generator" end>
          Generator
        </NavLink>
      </nav>
    </header>
  );
}
