import { CheckCircle, Clock4Icon, Home, TrashIcon } from "lucide-react";
import { NavLink } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="Footer">
      <NavLink to="/">
        <Home />
        <span className="dock-label">Home</span>
      </NavLink>

      <NavLink to="/todo">
        <Clock4Icon />
        <span className="dock-label">Todo Tasks</span>
      </NavLink>

      <NavLink to="/done">
        <CheckCircle />
        <span className="dock-label">Done Tasks</span>
      </NavLink>

      <NavLink to="/trash">
        <TrashIcon />
        <span className="dock-label">Trash</span>
      </NavLink>
    </footer>
  );
}