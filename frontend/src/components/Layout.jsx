import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  MessageCircle,
  FileCheck,
} from "lucide-react";

import logo from "../assets/logo.png";

/* ========================================
   COMPANY INFORMATION
======================================== */

const company = {
  name: "VISAKHA RMC",
  legalName: "VISAKHA READY MIX CONCRETE LLP",
  tagline: "Building Strength. Delivering Excellence.",
  phone: "+91 92987 55370",
  whatsapp: "919298755370",
  email: "sattiraju@visakharmc.com",
  gstin: "37ABDFV2421Q1ZR",
  address:
    "Ground Floor, Ass-41, 1-88, Peddipalem, Near HP Petrol Bunk, Anandapuram, Bheemunipatnam, Visakhapatnam, Andhra Pradesh - 531163",
};

const navItems = [
  { path: "/", label: "HOME" },
  { path: "/about", label: "ABOUT" },
  { path: "/services", label: "SERVICES" },
  { path: "/projects", label: "PROJECTS" },
  { path: "/team", label: "TEAM" },
  { path: "/testimonials", label: "TESTIMONIALS" },
  { path: "/contact", label: "CONTACT" },
];

const quickLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About Us" },
  { path: "/services", label: "Our Services" },
  { path: "/projects", label: "Our Projects" },
  { path: "/team", label: "Our Leadership" },
  { path: "/testimonials", label: "Testimonials" },
  { path: "/contact", label: "Contact Us" },
];

const services = [
  "Ready-Mix Concrete",
  "Concrete Pumping",
  "Customized Mix Designs",
  "Bulk Concrete Supply",
  "Quality Assurance",
  "Transportation & Delivery",
];

const whatsappUrl = `https://wa.me/${
  company.whatsapp
}?text=${encodeURIComponent(
  "Hello VISAKHA RMC, I would like to enquire about your ready-mix concrete services."
)}`;

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  company.address
)}`;

/* ========================================
   MAIN LAYOUT
======================================== */

export const Layout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path;

  /* Close mobile menu when route changes */

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  /* Scroll to top on page navigation */

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white font-body">

      {/* ========================================
          NAVIGATION
      ======================================== */}

      <nav
        className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm"
        data-testid="main-navigation"
      >
        <div className="container mx-auto px-4 sm:px-6 xl:px-12">

          <div className="flex items-center justify-between gap-4 h-20">

            {/* Logo */}

            <Link
              to="/"
              className="flex items-center flex-shrink-0"
              data-testid="logo-link"
            >
              <img
                src={logo}
                alt="VISAKHA RMC"
                className="h-14 sm:h-16 lg:h-[72px] w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}

            <div className="hidden xl:flex items-center gap-1">

              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={
                    isActive(item.path)
                      ? "page"
                      : undefined
                  }
                  className={`relative px-3 py-3 font-heading font-semibold text-xs tracking-wide transition-colors duration-300 group ${
                    isActive(item.path)
                      ? "text-orange-500"
                      : "text-[#142B59] hover:text-orange-500"
                  }`}
                  data-testid={`nav-link-${item.label.toLowerCase()}`}
                >
                  {item.label}

                  {/* Active / Hover Indicator */}

                  <span
                    className={`absolute bottom-0 left-3 right-3 h-[3px] rounded-full bg-orange-500 transition-transform duration-300 origin-center ${
                      isActive(item.path)
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />

                </Link>
              ))}

            </div>

            {/* Desktop CTA */}

            <div className="hidden xl:flex items-center flex-shrink-0">

              <Link
                to="/contact#quotation-form"
                className="group flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg font-heading font-bold text-xs uppercase tracking-wide transition-all duration-300"
              >
                Request a Quote

                <ArrowUpRight
                  size={17}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />

              </Link>

            </div>

            {/* Mobile Navigation Controls */}

            <div className="xl:hidden flex items-center gap-3">

              <a
                href={`tel:+${company.whatsapp}`}
                aria-label="Call VISAKHA RMC"
                className="w-10 h-10 rounded-lg bg-orange-50 text-orange-500 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors"
              >
                <Phone size={19} />
              </a>

              <button
                type="button"
                onClick={() =>
                  setMobileMenuOpen((prev) => !prev)
                }
                aria-label={
                  mobileMenuOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                className="w-10 h-10 rounded-lg bg-[#F8FAFC] text-[#142B59] flex items-center justify-center hover:bg-orange-50 hover:text-orange-500 transition-colors"
                data-testid="mobile-menu-toggle"
              >
                {mobileMenuOpen ? (
                  <X size={25} />
                ) : (
                  <Menu size={25} />
                )}
              </button>

            </div>

          </div>
        </div>

        {/* ========================================
            MOBILE MENU
        ======================================== */}

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="xl:hidden bg-white border-t border-gray-200 shadow-lg overflow-hidden"
              data-testid="mobile-menu"
            >
              <div className="container mx-auto px-5 py-5 max-h-[calc(100dvh-80px)] overflow-y-auto">

                <div className="space-y-1">

                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.035,
                      }}
                    >
                      <Link
                        to={item.path}
                        onClick={() =>
                          setMobileMenuOpen(false)
                        }
                        aria-current={
                          isActive(item.path)
                            ? "page"
                            : undefined
                        }
                        className={`flex items-center justify-between px-4 py-3.5 rounded-lg font-heading font-semibold text-sm tracking-wide transition-all duration-300 ${
                          isActive(item.path)
                            ? "bg-orange-50 text-orange-600 border-l-4 border-orange-500"
                            : "text-[#142B59] hover:text-orange-500 hover:bg-gray-50"
                        }`}
                        data-testid={`mobile-nav-link-${item.label.toLowerCase()}`}
                      >
                        {item.label}

                        <ChevronRight size={17} />

                      </Link>
                    </motion.div>
                  ))}

                </div>

                {/* Mobile CTA */}

                <div className="mt-5 pt-5 border-t border-gray-200">

                  <Link
                    to="/contact#quotation-form"
                    onClick={() =>
                      setMobileMenuOpen(false)
                    }
                    className="flex items-center justify-center gap-3 w-full bg-orange-500 hover:bg-orange-600 text-white px-5 py-4 rounded-lg font-heading font-bold text-sm transition-colors"
                  >
                    Request a Quote

                    <ArrowRight size={18} />

                  </Link>

                  <a
                    href={`tel:+${company.whatsapp}`}
                    className="flex items-center justify-center gap-2 mt-4 text-[#142B59] font-semibold text-sm"
                  >
                    <Phone
                      size={16}
                      className="text-orange-500"
                    />

                    {company.phone}

                  </a>

                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </nav>

      {/* ========================================
          MAIN CONTENT
      ======================================== */}

      <main className="pt-20 flex-1">
        {children}
      </main>

      {/* ========================================
          FOOTER
      ======================================== */}

      <footer
        className="relative bg-[#142B59] text-white overflow-hidden"
        data-testid="main-footer"
      >

        {/* Orange Top Border */}

        <div className="h-1 bg-orange-500" />

        {/* Decorative Background */}

        <div className="absolute -top-40 -right-40 w-[450px] h-[450px] rounded-full border-[65px] border-white/[0.025] pointer-events-none" />

        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full border-[60px] border-white/[0.025] pointer-events-none" />

        <div className="relative container mx-auto px-6 lg:px-12">

          {/* ========================================
              FOOTER CONTACT STRIP
          ======================================== */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-b border-white/10">

            {/* Phone */}

            <a
              href={`tel:+${company.whatsapp}`}
              className="group flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-colors">

                <Phone
                  size={23}
                  className="text-orange-400 group-hover:text-white transition-colors"
                />

              </div>

              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
                  Call Us
                </p>

                <p className="text-white font-semibold text-sm sm:text-base">
                  {company.phone}
                </p>
              </div>

            </a>

            {/* Email */}

            <a
              href={`mailto:${company.email}`}
              className="group flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-colors">

                <Mail
                  size={23}
                  className="text-orange-400 group-hover:text-white transition-colors"
                />

              </div>

              <div className="min-w-0">
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
                  Email Us
                </p>

                <p className="text-white font-semibold text-sm break-all">
                  {company.email}
                </p>
              </div>

            </a>

            {/* Location */}

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-colors">

                <MapPin
                  size={23}
                  className="text-orange-400 group-hover:text-white transition-colors"
                />

              </div>

              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
                  Our Location
                </p>

                <p className="text-white font-semibold text-sm">
                  Anandapuram, Visakhapatnam
                </p>

                <p className="text-gray-400 text-xs mt-1">
                  Andhra Pradesh, India
                </p>
              </div>

            </a>

          </div>

          {/* ========================================
              MAIN FOOTER CONTENT
          ======================================== */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-12 lg:py-14">

            {/* Company Information */}

            <div className="lg:col-span-4">

              <Link
                to="/"
                className="inline-flex bg-white rounded-lg px-4 py-2 mb-5"
              >
                <img
                  src={logo}
                  alt="VISAKHA RMC"
                  loading="lazy"
                  className="h-20 w-auto object-contain"
                />
              </Link>

              <h3 className="font-heading font-bold text-base text-white leading-relaxed mb-3">
                VISAKHA READY MIX CONCRETE LLP
              </h3>

              <div className="w-10 h-[3px] rounded-full bg-orange-500 mb-4" />

              <p className="text-gray-300 text-sm leading-relaxed mb-5 max-w-sm">
                Committed to delivering quality-focused
                ready-mix concrete solutions for residential,
                commercial, industrial and infrastructure
                construction requirements.
              </p>

              <p className="text-orange-400 font-heading font-semibold text-sm leading-relaxed mb-5">
                Building Strength.
                <br />
                Delivering Excellence.
              </p>

              {/* GST Details */}

              <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg px-4 py-3">

                <FileCheck
                  size={22}
                  className="text-orange-400"
                />

                <div>
                  <p className="text-gray-400 text-[10px] uppercase tracking-wider mb-1">
                    GST Registered Business
                  </p>

                  <p className="text-white font-semibold text-xs tracking-wide">
                    {company.gstin}
                  </p>
                </div>

              </div>

            </div>

            {/* Quick Links */}

            <div className="lg:col-span-2">

              <h3 className="font-heading font-bold text-base text-white mb-3">
                Quick Links
              </h3>

              <div className="w-8 h-[3px] bg-orange-500 rounded-full mb-6" />

              <ul className="space-y-3">

                {quickLinks.map((item) => (
                  <li key={item.path}>

                    <Link
                      to={item.path}
                      className="group flex items-center gap-2 text-gray-300 hover:text-orange-400 text-sm transition-colors"
                      data-testid={`footer-link-${
                        item.path.slice(1) || "home"
                      }`}
                    >
                      <ChevronRight
                        size={14}
                        className="text-orange-500 group-hover:translate-x-1 transition-transform"
                      />

                      {item.label}

                    </Link>

                  </li>
                ))}

              </ul>

            </div>

            {/* Our Services */}

            <div className="lg:col-span-3">

              <h3 className="font-heading font-bold text-base text-white mb-3">
                Our Services
              </h3>

              <div className="w-8 h-[3px] bg-orange-500 rounded-full mb-6" />

              <ul className="space-y-3">

                {services.map((service) => (
                  <li key={service}>

                    <Link
                      to="/services"
                      className="group flex items-center gap-2 text-gray-300 hover:text-orange-400 text-sm transition-colors"
                    >
                      <ChevronRight
                        size={14}
                        className="text-orange-500 flex-shrink-0 group-hover:translate-x-1 transition-transform"
                      />

                      {service}

                    </Link>

                  </li>
                ))}

              </ul>

            </div>

            {/* Registered Address */}

            <div className="lg:col-span-3">

              <h3 className="font-heading font-bold text-base text-white mb-3">
                Registered Office
              </h3>

              <div className="w-8 h-[3px] bg-orange-500 rounded-full mb-6" />

              <div className="flex items-start gap-3 mb-5">

                <MapPin
                  size={20}
                  className="text-orange-400 flex-shrink-0 mt-1"
                />

                <address className="not-italic text-gray-300 text-sm leading-[1.9]">
                  Ground Floor, Ass-41, 1-88,
                  <br />
                  Peddipalem, Near HP Petrol Bunk,
                  <br />
                  Anandapuram, Bheemunipatnam,
                  <br />
                  Visakhapatnam, Andhra Pradesh,
                  <br />
                  PIN - 531163, India.
                </address>

              </div>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-orange-400 hover:text-white font-semibold text-sm mb-6 transition-colors"
              >
                Get Directions

                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />

              </a>

              {/* WhatsApp Contact */}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3.5 rounded-lg font-heading font-bold text-sm transition-colors"
              >
                <MessageCircle size={20} />

                Connect on WhatsApp

                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />

              </a>

            </div>

          </div>

        </div>

        {/* ========================================
            FOOTER BOTTOM BAR
        ======================================== */}

        <div className="relative bg-[#0D1E40] border-t border-white/10">

          <div className="container mx-auto px-6 lg:px-12 py-5">

            <div className="flex flex-col lg:flex-row items-center justify-between gap-3">

              <p className="text-gray-400 text-xs sm:text-sm text-center lg:text-left">
                © {new Date().getFullYear()}{" "}
                VISAKHA READY MIX CONCRETE LLP.
                All rights reserved.
              </p>

              <p className="text-gray-400 text-xs text-center">
                Building Strength.{" "}
                <span className="text-orange-400">
                  Delivering Excellence.
                </span>
              </p>

            </div>

          </div>

        </div>

      </footer>

      {/* ========================================
          FLOATING WHATSAPP BUTTON
      ======================================== */}

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat with VISAKHA RMC on WhatsApp"
        title="Chat with us on WhatsApp"
        className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 w-14 h-14 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-full flex items-center justify-center shadow-lg"
      >

        <MessageCircle
          size={29}
          strokeWidth={2}
        />

        {/* Desktop Tooltip */}

        <span className="hidden sm:block absolute right-[68px] whitespace-nowrap bg-[#142B59] text-white text-xs font-semibold px-4 py-2.5 rounded-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none shadow-lg">
          Chat with us
        </span>

      </motion.a>

    </div>
  );
};