import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { NavLinkProps } from "../../types";

/**
 * A single navigation link used in the header and footer.
 *
 * Highlights itself as active when the current full URL (pathname
 * combined with hash) matches its target, so it works for both plain
 * routes ("/newsletter") and in-page anchors ("/#projects").
 */
const NavLink: React.FC<NavLinkProps> = ({ to, label, onClick }) => {
  const location = useLocation();
  const { theme } = useSelector((state: RootState) => state.theme);
  const currentUrl = `${location.pathname}${location.hash}`;
  const isActive = currentUrl === to;

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`transition-colors px-3 py-2 rounded-lg ${
        isActive
          ? `font-bold ${theme === "dark" ? "text-white" : "text-[#1A1A1A]"}`
          : theme === "dark"
          ? "text-white"
          : "text-[#1A1A1A]"
      }`}
    >
      {label}
    </Link>
  );
};

export default NavLink;
