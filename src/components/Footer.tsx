import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Facebook, Youtube, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-yellow-500 rounded flex items-center justify-center">
              <span className="text-primary-900 font-bold text-xl">H</span>
            </div>
            <div>
              <p className="font-bold text-xl leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                Hire BizBoosters
              </p>
              <p className="text-xs tracking-widest uppercase text-blue-300">Consultancy</p>
            </div>
          </div>
          <p className="text-blue-200 text-sm leading-relaxed">
            Empowering businesses with strategic insights and expert guidance to achieve sustainable growth and success.
          </p>
          <div className="flex gap-3 mt-5">
            {[
              { Icon: Facebook, href: "https://www.facebook.com/reachus.hire", label: "Facebook" },
              { Icon: Youtube, href: "https://www.youtube.com/@reachushire", label: "YouTube" },
              { Icon: Linkedin, href: "https://www.linkedin.com/company/hire-bizbooster/?viewAsMember=true", label: "LinkedIn" },
              { Icon: Instagram, href: "https://www.instagram.com/reachushire/", label: "Instagram" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-blue-700 flex items-center justify-center hover:bg-yellow-500 hover:border-yellow-500 transition-colors"
                aria-label={label}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-lg mb-5 text-yellow-400" style={{ fontFamily: "'Playfair Display', serif" }}>
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              ["Home", "/"],
              ["About Us", "/about"],
              ["Our Services", "/services"],
              ["Industries", "/industries"],
              ["Careers", "/careers"],
              ["Contact", "/contact"],
            ].map(([label, path]) => (
              <li key={label}>
                <Link
                  to={path}
                  className="text-blue-200 hover:text-yellow-400 transition-colors flex items-center gap-1"
                >
                  <span className="text-yellow-500">›</span> {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-bold text-lg mb-5 text-yellow-400" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our Services
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              "Business Consulting",
              "Financial Advisory",
              "HR Solutions",
              "IT Consulting",
              "Legal & Compliance",
              "Strategy Planning",
            ].map((s) => (
              <li key={s}>
                <Link
                  to="/services"
                  className="text-blue-200 hover:text-yellow-400 transition-colors flex items-center gap-1"
                >
                  <span className="text-yellow-500">›</span> {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-lg mb-5 text-yellow-400" style={{ fontFamily: "'Playfair Display', serif" }}>
            Contact Us
          </h4>
          <ul className="space-y-4 text-sm text-blue-200">
            <li className="flex gap-3">
              <MapPin size={16} className="text-yellow-500 shrink-0 mt-0.5" />
              <span>Plot No. 12, MG Road, Rajahmundry, Andhra Pradesh 533101, India</span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="text-yellow-500 shrink-0" />
              <a href="tel:+919876543210" className="hover:text-yellow-400">+91 98765 43210</a>
            </li>
            <li className="flex gap-3">
              <Mail size={16} className="text-yellow-500 shrink-0" />
              <a href="mailto:info@hirebizboostersconsultancy.com" className="hover:text-yellow-400 break-all">
                info@hirebizboostersconsultancy.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-blue-900 text-center py-5 text-sm text-blue-400">
        © {new Date().getFullYear()} Manyam Consultancy Technology pvt Ltd. All rights reserved.
      </div>
    </footer>
  );
}
