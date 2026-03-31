"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import { siteConfig } from "@/lib/siteConfig";

const navItems = [
  { href: "/painting/interior", label: "Interior Painting" },
  { href: "/painting/exterior", label: "Exterior Painting" },
] as const;

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (!menuOpen) {
      setServicesOpen(false);
    }
  };

  const isServicesActive = navItems.some((item) => item.href === pathname);
  const isAboutActive = pathname === "/about";

  return (
    <>
      <style jsx>{`
        li {
          font-family: "Helvetica Neue", Arial, sans-serif;
          font-size: 18px;
          font-weight: 400;
          line-height: 25.2px;
          text-align: left;
          text-underline-position: from-font;
          text-decoration-skip-ink: none;
          color: #07070780;
        }
        li:active {
          color: black;
        }
      `}</style>

      {/* Top Nav Bar */}
      <nav className="relative z-50 bg-white">
        <div className="flex items-center justify-between px-8 lg:px-20 py-4">
          <Link href="/" className="flex items-center space-x-4 py-2">
            <span className="text-xl font-semibold text-gray-900 tracking-tight">
              {siteConfig.siteName}
            </span>
          </Link>

          <ul className="hidden lg:flex items-center space-x-6 text-base font-medium">
            <li>
              <Link
                href="/"
                className={`hover:text-black transition ${
                  pathname === "/" ? "text-black" : ""
                }`}
              >
                Home
              </Link>
            </li>

            <li className="group relative">
              <Link
                href="#"
                className={`hover:text-black transition flex items-center ${
                  isServicesActive ? "text-black" : ""
                }`}
              >
                Services
                <span className="ml-1 text-sm">▾</span>
              </Link>
              <div className="hidden group-hover:block absolute top-full left-0 w-48 bg-white shadow-md rounded-md p-2 mt-0 border border-gray-200 z-20">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-4 py-2 hover:bg-gray-100 rounded-md transition ${
                      pathname === item.href ? "text-black" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </li>

            <li>
              <Link
                href="/about"
                className={`hover:text-black transition ${
                  isAboutActive ? "text-black" : ""
                }`}
              >
                About
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                className={`hover:text-black transition ${pathname === "/contact" ? "text-black" : ""
                  }`}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="hidden lg:flex items-center space-x-2">
            <Link href="/estimate">
              <button className="bg-green-700 text-white px-4 py-2 rounded-full hover:bg-green-600 transition">
                Get Estimate
              </button>
            </Link>
          </div>

          <button
            onClick={toggleMenu}
            className="lg:hidden text-green-700 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        <div
          className={`fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ${
            menuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          } lg:hidden`}
          onClick={toggleMenu}
          aria-hidden={!menuOpen}
        />

        <div
          className={`fixed top-0 left-0 h-full w-3/4 max-w-sm bg-white z-50 transform transition-transform duration-300 lg:hidden flex flex-col ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200">
            <Link href="/" className="flex items-center space-x-4">
              <span className="text-lg font-semibold text-gray-900">
                {siteConfig.siteName}
              </span>
            </Link>
            <button
              onClick={toggleMenu}
              className="text-green-700 focus:outline-none"
              aria-label="Close Menu"
            >
              <FiX size={24} />
            </button>
          </div>

          <ul className="flex-1 overflow-y-auto px-4 py-6 space-y-4 text-lg">
            <li>
              <Link
                href="/"
                onClick={toggleMenu}
                className={`block transition ${pathname === "/" ? "text-black" : ""
                  }`}
              >
                Home
              </Link>
            </li>

            <li>
              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`flex items-center justify-between w-full text-left transition ${
                  isServicesActive ? "text-black" : ""
                }`}
              >
                <span>Services</span>
                <span className="ml-2 text-sm">{servicesOpen ? "▴" : "▾"}</span>
              </button>
              <ul
                className={`mt-2 ml-4 space-y-2 overflow-hidden transition-all duration-300 ${
                  servicesOpen ? "max-h-96" : "max-h-0"
                }`}
              >
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={toggleMenu}
                      className={`block px-2 py-1 rounded-md hover:bg-gray-100 ${
                        pathname === item.href ? "text-black" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li>
              <Link
                href="/about"
                onClick={toggleMenu}
                className={`block transition ${isAboutActive ? "text-black" : ""}`}
              >
                About
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                onClick={toggleMenu}
                className={`block transition ${pathname === "/contact" ? "text-black" : ""
                  }`}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="p-4 border-t border-gray-200">
            <Link href="/estimate" onClick={toggleMenu}>
              <button className="w-full bg-green-700 text-white py-3 rounded-full hover:bg-green-600 transition">
                Get Estimate
              </button>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
