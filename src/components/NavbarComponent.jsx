import { Link, useLocation } from "react-router-dom";

export default function NavbarComponent() {

  const location = useLocation();

  return (
    <nav className="bg-white-500 text-blue p-4 flex gap-6">

      <Link to="/">My Dictionary</Link>

      {location.pathname !== "/dictionary" && (
        <Link to="/dictionary">Dictionary</Link>
      )}

    </nav>
  );
}