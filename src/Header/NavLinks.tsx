import { Link, useLocation } from "react-router-dom";

const NavLinks = () => {
  const links = [
    { name: "Find Jobs", url: "find-jobs" },
    { name: "Find Talent", url: "find-talent" },
    { name: "Upload Jobs", url: "upload-jobs" },
    { name: "About Us", url: "about" }, // Spelling fix: 'Abiut' -> 'About'
  ]
  const location =useLocation();
  
  return (
    <div className="flex gap-5">
      {links.map((link, index) => (
        <Link 
          key={index} 
          to={link.url} 
          className="hover:text-blue-500 transition-colors"
        >
          {link.name}
        </Link>
      ))}
    </div>
  );
};

export default NavLinks;