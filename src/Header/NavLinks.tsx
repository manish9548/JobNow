import { Link, useLocation } from "react-router-dom";

const NavLinks = () => {
  const links = [
    { name: "Find Jobs", url: "find-jobs" },
    { name: "Find Talent", url: "find-talent" },
    { name: "Upload Jobs", url: "upload-jobs" },
    { name: "About Us", url: "about" },
  ];

  const location = useLocation();

  return (
    <div className="flex gap-5 text-mineshaft-300 h-full items-center">
      {links.map((link) => (
        <div
          key={link.url} // ✅ FIX 1: key yaha hona chahiye
          className={`${
            location.pathname.startsWith("/" + link.url) // ✅ FIX 2: better matching
              ? "border-bright-sun-400 text-bright-sun-400"
              : "border-transparent"
          } border-t-[3px] h-full flex items-center`}
        >
          <Link
            to={link.url}
            className="hover:text-blue-500 transition-colors"
          >
            {link.name}
          </Link>
        </div>
      ))}
    </div>
  );
};

export default NavLinks;