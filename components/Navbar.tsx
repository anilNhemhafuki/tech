'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { IoIosCloseCircle } from 'react-icons/io';
import { FaCaretDown } from 'react-icons/fa';
import { TbMenu3 } from 'react-icons/tb';

import company__logo from '../public/company__logo.webp';

// Services menu (clean data)
const menu = [
  { title: 'Web Design', description: 'User-Centric Websites' },
  { title: 'UI/UX Design', description: 'Seamless User Experiences' },
  { title: 'App Development', description: 'Crafting Seamless Apps' },
  { title: 'Graphic Design', description: 'Creative & Unique Designs' },
  { title: 'Digital Marketing', description: 'Boost Your Brand' },
];

const Navbar = () => {
  const [isMobileView, setIsMobileView] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [activeSubmenu, setActiveSubmenu] = useState(false);

  const sidebarRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLButtonElement>(null);

  // Open mobile menu
  const openMobileMenu = () => {
    setIsMobileView(true);
    document.body.style.overflow = 'hidden';
  };

  // Close mobile menu
  const closeMobileMenu = () => {
    setIsMobileView(false);
    setActiveSubmenu(false);
    document.body.style.overflow = 'auto';
  };

  // Handle scroll: hide/show nav, add shadow
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setIsScrolled(current > 50);
      setIsNavVisible(current < lastScrollY || current < 50);
      setLastScrollY(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Close mobile menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target as Node)
      ) {
        closeMobileMenu();
      }
    };

    if (isMobileView) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileView]);

  return (
    <header
      className={`
        fixed top-0 w-full z-50 flex items-center justify-center
        px-4 sm:px-6 lg:px-20 h-16
        transition-all duration-300 ease-in-out
        ${isScrolled ? 'bg-white shadow-sm' : 'bg-white'}
        ${isNavVisible ? 'translate-y-0' : '-translate-y-full'}
      `}
    >
      <div className="max-w-7xl w-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src={company__logo}
            alt="M.A.P. Tech Logo"
            width={122}
            height={40}
            priority
            className="h-8 sm:h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <Link
            href="/about"
            className="py-2 text-gray-700 hover:text-blue-700 transition-colors"
          >
            About Us
          </Link>

          <div className="relative group">
            <button
              ref={servicesRef}
              className="flex items-center gap-1 py-2 text-gray-700 hover:text-blue-700 transition-colors"
              aria-haspopup="true"
              aria-expanded={activeSubmenu}
              type="button"
            >
              Services{' '}
              <FaCaretDown className="text-xs transition-transform group-hover:rotate-180" />
            </button>

            {/* Hover Submenu (Desktop) */}
            <div
              className="absolute left-0 mt-2 w-max min-w-64 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50"
              style={{ top: '100%' }}
            >
              <div className="grid grid-cols-1 gap-1 p-3">
                {menu.map((item, i) => (
                  <Link
                    key={i}
                    href={`/services#${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                    className="flex flex-col p-3 rounded-md hover:bg-gray-50 transition-colors group/item"
                  >
                    <span className="font-medium text-gray-800 text-sm group-hover/item:text-blue-700">
                      {item.title}
                    </span>
                    <span className="text-gray-500 text-xs mt-1">
                      {item.description}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/product"
            className="py-2 text-gray-700 hover:text-blue-700 transition-colors"
          >
            Products
          </Link>
          <Link
            href="/portfolio"
            className="py-2 text-gray-700 hover:text-blue-700 transition-colors"
          >
            Our Work
          </Link>
          <Link
            href="/insights"
            className="py-2 text-gray-700 hover:text-blue-700 transition-colors"
          >
            Insights
          </Link>
          <Link
            href="/contact"
            className="py-2 text-gray-700 hover:text-blue-700 transition-colors"
          >
            Contact Us
          </Link>

          <Link
            href="/DemoRequest"
            className="ml-6 px-4 py-1.5 text-xs bg-blue-700 text-white rounded-md hover:bg-blue-800 transition-colors"
          >
            Get a Demo
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={openMobileMenu}
          aria-label="Open menu"
          className="lg:hidden p-2 text-2xl text-gray-700"
          type="button"
        >
          <TbMenu3 />
        </button>

        {/* Mobile Sidebar Overlay */}
        {isMobileView && (
          <div
            className="fixed inset-0 bg-black bg-opacity-30 z-40"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />
        )}

        {/* Mobile Sidebar */}
        {isMobileView && (
          <aside
            ref={sidebarRef}
            className="fixed top-0 left-0 w-4/5 max-w-sm h-full bg-white shadow-xl z-50 p-6 transform transition-transform duration-300 ease-in-out"
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={closeMobileMenu}
              aria-label="Close menu"
              className="absolute top-4 right-4 text-2xl text-gray-600 hover:text-blue-700"
            >
              <IoIosCloseCircle />
            </button>

            <nav className="mt-16">
              <ul className="space-y-1 text-sm font-medium">
                <li>
                  <Link
                    href="/"
                    onClick={closeMobileMenu}
                    className="block py-3 px-2 rounded-md hover:bg-gray-100 transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    onClick={closeMobileMenu}
                    className="block py-3 px-2 rounded-md hover:bg-gray-100 transition-colors"
                  >
                    About Us
                  </Link>
                </li>

                <li>
                  <button
                    type="button"
                    onClick={() => setActiveSubmenu(!activeSubmenu)}
                    className="flex justify-between items-center w-full py-3 px-2 rounded-md hover:bg-gray-100 transition-colors text-left"
                  >
                    Services
                    <FaCaretDown
                      className={`text-xs transition-transform ${activeSubmenu ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {activeSubmenu && (
                    <ul className="mt-2 pl-4 space-y-2 border-l-2 border-gray-200">
                      {menu.map((item, i) => (
                        <li key={i}>
                          <Link
                            href={`/services#${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                            onClick={closeMobileMenu}
                            className="block py-2 text-gray-700 hover:text-blue-700 transition-colors text-sm"
                          >
                            <span className="font-medium">{item.title}</span>
                            <br />
                            <span className="text-gray-500">
                              {item.description}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>

                <li>
                  <Link
                    href="/product"
                    onClick={closeMobileMenu}
                    className="block py-3 px-2 rounded-md hover:bg-gray-100 transition-colors"
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link
                    href="/portfolio"
                    onClick={closeMobileMenu}
                    className="block py-3 px-2 rounded-md hover:bg-gray-100 transition-colors"
                  >
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link
                    href="/insights"
                    onClick={closeMobileMenu}
                    className="block py-3 px-2 rounded-md hover:bg-gray-100 transition-colors"
                  >
                    Insights
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    onClick={closeMobileMenu}
                    className="block py-3 px-2 rounded-md hover:bg-gray-100 transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>

                <li>
                  <Link
                    href="/DemoRequest"
                    onClick={closeMobileMenu}
                    className="mt-6 block text-center w-full py-2.5 text-xs bg-blue-700 text-white rounded-md hover:bg-blue-800 transition-colors"
                  >
                    Get a Demo
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>
        )}
      </div>
    </header>
  );
};

export default Navbar;
