"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Home,
  Building,
  Phone,
  User,
  MessageCircle,
} from "lucide-react";

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const openWhatsApp = () => {
    // Nigerian WhatsApp number - replace with actual company number
    const phoneNumber = "+2348166897526";
    const message =
      "Hello IDYLLIC, I'd like to get more information about your properties.";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  const navItems = [
    { name: "About Us", href: "/about", icon: Home },
    { name: "Properties", href: "/properties", icon: Building },
    { name: "Agents", href: "/agents", icon: User },
  ];

  return (
    <>
      {/* Navigation Bar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-gray-white shadow-lg py-2" // Using GRAY-WHITE (#EDEDED)
            : "bg-gray-white backdrop-blur-sm py-4" // Using GRAY-WHITE with opacity
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <img
                src="/company_logo.png"
                alt="company_logo"
                className="h-[3rem] w-[3rem]"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center space-x-1 text-charcoal-black hover:text-gold font-medium transition-colors duration-200 group relative py-2" // CHARCOAL BLACK to GOLD on hover
                  >
                    <span>{item.name}</span>
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-300" />{" "}
                    {/* GOLD underline */}
                  </Link>
                );
              })}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* WhatsApp Button */}
              <button
                onClick={openWhatsApp}
                className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors duration-200"
                title="Chat with us on WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </button>

              {/* Get in Touch Button */}
              <button
                onClick={openWhatsApp}
                className="bg-gold text-charcoal-black px-6 py-2 rounded-lg hover:bg-gold/90 transition-colors duration-200 font-medium" // GOLD background, CHARCOAL BLACK text
              >
                Get in touch
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center space-x-2">
              {/* Mobile WhatsApp Button */}
              <button
                onClick={openWhatsApp}
                className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors duration-200"
                title="Chat with us on WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </button>

              <button
                onClick={toggleMenu}
                className="p-2 text-charcoal-black hover:text-gold hover:bg-gold/10 rounded-lg transition-colors duration-200" // CHARCOAL BLACK to GOLD on hover
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-gray-white border-t border-gold/20 shadow-xl">
            {" "}
            {/* GRAY-WHITE background with GOLD border */}
            <div className="px-4 pt-2 pb-6 space-y-4">
              {/* Mobile Navigation Items */}
              <div className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center space-x-3 p-3 text-charcoal-black hover:text-gold hover:bg-gold/10 rounded-lg transition-colors duration-200 font-medium" // CHARCOAL BLACK to GOLD on hover
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Mobile Action Buttons */}
              <div className="pt-4 border-t border-gold/20 space-y-3">
                {" "}
                {/* GOLD border */}
                <button
                  onClick={() => {
                    openWhatsApp();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center space-x-3 w-full p-3 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors duration-200"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat on WhatsApp</span>
                </button>
                <button
                  onClick={() => {
                    openWhatsApp();
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-gold text-charcoal-black py-3 rounded-lg hover:bg-gold/90 transition-colors duration-200 font-medium" // GOLD background, CHARCOAL BLACK text
                >
                  Get in touch
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Add padding to prevent content from being hidden behind fixed nav */}
      <div className="h-16 lg:h-20"></div>
    </>
  );
};

export default Nav;
