import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { contactList, navbarList } from "../constants";

const NavbarTwo = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`${isHome ? "bg-white text-black" : "bg-black border-b border-white/20 text-white"} sticky top-0 z-50 flex h-12 w-full items-center transition-all duration-300 ${isScrolled ? "border-b border-black/10" : "border-b border-white/20"}`}
    >
      <div className="flex w-full items-center justify-between px-6">
        <div
          className={`akshar-400 text-lg tracking-tighter transition-all duration-200 ${
            isScrolled
              ? "opacity-100 translate-y-0"
              : "pointer-events-none opacity-0 translate-y-2"
          }`}
        >
          kutukalan
        </div>

        <nav className="flex items-center gap-6">
          <div className="flex items-center gap-6">
            {navbarList.map((item) => (
              <Link key={item.id} to={item.link}>
                <span className="text-xs whitespace-nowrap transition">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-6">
            {contactList.map((item) => (
              <Link key={item.id} to={item.link}>
                <span className="akshar-400 text-xs whitespace-nowrap transition">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default NavbarTwo;
