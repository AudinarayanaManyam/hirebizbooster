



import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  {
    label: "Services",
    path: "/services",
    children: [
      {
        label: "Business Consulting",
        path: "/services#business",
        icon: "💼",
        description: "Strategy & growth solutions",
      },
      {
        label: "Financial Advisory",
        path: "/services#financial",
        icon: "📊",
        description: "Investment & risk planning",
      },
      {
        label: "HR Solutions",
        path: "/services#hr",
        icon: "👥",
        description: "Talent & workforce management",
      },
      {
        label: "IT Consulting",
        path: "/services#it",
        icon: "💻",
        description: "Tech strategy & digital ops",
      },
    ],
  },
  { label: "About Us", path: "/about" },
  { label: "Industries", path: "/industries" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  // const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  // useEffect(() => {
  //   const onScroll = () => setScrolled(window.scrollY > 50);
  //   window.addEventListener("scroll", onScroll);
  //   // Set initial state
  //   setScrolled(window.scrollY > 50);
  //   return () => window.removeEventListener("scroll", onScroll);
  // }, []);

  useEffect(() => {
    setOpen(false);
    setDropdown(null);
    setMobileServicesOpen(false);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-primary-900 py-4 transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-700 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xl">H</span>
            </div>
            <div>
              <p
                className="font-bold text-lg leading-tight text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Hire BizBoosters
              </p>
              <p className="text-xs tracking-widest uppercase text-blue-200">
                Consultancy
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdown(link.label)}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <button
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded transition-colors text-white hover:text-yellow-300`}
                  >
                    {link.label} <ChevronDown size={14} />
                  </button>
                  {dropdown === link.label && (
                    <div className="absolute top-full left-0 mt-1 w-52 bg-white shadow-xl rounded-lg overflow-hidden border border-gray-100">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.path}
                          className="block px-4 py-3 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`px-4 py-2 text-sm font-semibold rounded transition-colors ${
                    link.label === "About Us" ? "mt-2" : ""
                  } ${
                    location.pathname === link.path
                      ? "text-yellow-300"
                      : "text-white hover:text-yellow-300"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              to="/contact"
              className="ml-4 bg-yellow-500 hover:bg-yellow-400 text-primary-900 font-bold px-5 py-2 rounded text-sm transition-colors"
            >
              Get a Free Quote
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-1 transition-colors text-white"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Menu — slide in from right */}
      <div
        className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden overflow-y-auto ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Mobile menu header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-primary-800">
          <p className="text-white font-bold text-base">Menu</p>
          <button
            onClick={() => setOpen(false)}
            className="text-white/70 hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex flex-col">
          {navLinks.map((link) => (
            <div key={link.label} className="border-b border-gray-100">
              {link.children ? (
                <>
                  {/* Services accordion toggle */}
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className={`flex items-center justify-between w-full px-5 py-4 text-left font-semibold text-[15px] transition-colors ${
                      mobileServicesOpen
                        ? "text-primary-700 bg-primary-50"
                        : "text-gray-800 hover:bg-gray-50"
                    }`}
                    aria-expanded={mobileServicesOpen}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-300 ${
                        mobileServicesOpen
                          ? "rotate-180 text-primary-600"
                          : "text-gray-400"
                      }`}
                    />
                  </button>

                  {/* Animated accordion panel */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      mobileServicesOpen ? "max-h-[500px]" : "max-h-0"
                    }`}
                  >
                    <div className="bg-gray-50 pb-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.path}
                          className="flex items-center gap-3 px-5 py-3 pl-6 border-b border-gray-100 last:border-0 group hover:bg-primary-50 transition-colors"
                        >
                          {/* Icon */}
                          <span className="text-xl w-9 h-9 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0 border border-gray-100">
                            {child.icon}
                          </span>

                          {/* Text */}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-800 group-hover:text-primary-700 transition-colors">
                              {child.label}
                            </p>
                            <p className="text-xs text-gray-500 mt-0.5 truncate">
                              {child.description}
                            </p>
                          </div>

                          {/* Arrow */}
                          <ChevronRight
                            size={16}
                            className="text-gray-300 group-hover:text-primary-500 group-hover:translate-x-0.5 transition-all flex-shrink-0"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  to={link.path}
                  className={`flex items-center px-5 py-4 font-semibold text-[15px] transition-colors ${
                    location.pathname === link.path
                      ? "text-primary-700 bg-primary-50"
                      : "text-gray-800 hover:bg-gray-50 hover:text-primary-700"
                  }`}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}

          {/* CTA block */}
          <div className="m-5 rounded-xl overflow-hidden bg-gradient-to-br from-primary-800 to-primary-600 p-5">
            <p className="text-blue-200 text-xs mb-1">Ready to grow?</p>
            <p className="text-white font-semibold text-sm mb-4 leading-snug">
              Get expert advice tailored for your business
            </p>
            <Link
              to="/contact"
              className="block text-center bg-yellow-500 hover:bg-yellow-400 active:scale-95 text-primary-900 font-bold px-4 py-3 rounded-lg text-sm transition-all"
            >
              ⚡ Get a Free Quote
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}