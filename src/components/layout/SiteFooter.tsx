import { useSelector } from "react-redux";
import NavLink from "./NavLink";
import type { RootState } from "../../app/store";

/** Secondary links shown at the bottom of every page. */
const FOOTER_LINKS = [
  { label: "Twitter", to: "#" },
  { label: "LinkedIn", to: "#" },
  { label: "Email", to: "#" },
  { label: "RSS feed", to: "#" },
  { label: "Add to Feedly", to: "#" },
];

/** Site-wide footer with copyright notice and social/RSS links. */
const SiteFooter = () => {
  const { theme } = useSelector((state: RootState) => state.theme);
  const isDark = theme === "dark";
  const bgColor = isDark ? "bg-[#090D1F]" : "bg-white";
  const textColor = isDark ? "text-white" : "text-[#1A1A1A]";

  return (
    <footer className={`w-full text-xl font-normal ${bgColor} ${textColor}`}>
      <div className="mx-auto flex flex-col lg:flex-row lg:justify-start items-center lg:items-center min-h-20 px-6 md:px-10 lg:px-25 py-5 lg:py-7 gap-3 lg:gap-0">
        <p>&copy; 2023</p>
        {FOOTER_LINKS.map((link) => (
          <NavLink key={link.label} to={link.to} label={link.label} />
        ))}
      </div>
    </footer>
  );
};

export default SiteFooter;
