import { useLocation } from "react-router-dom";
import Brand from "./Brand";
import SearchBar from "./SearchBar";

export default function Header() {
  const currentRoute = useLocation();
  const notDashboard = currentRoute.pathname !== "/";

  return (
    <header className="Header">
      <div className="HeaderContainer">
        <Brand />
        {notDashboard && <SearchBar />}
      </div>
    </header>
  );
}