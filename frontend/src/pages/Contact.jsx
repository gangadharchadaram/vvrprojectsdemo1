import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Building2,
  FileCheck,
  MessageCircle,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  UserRound,
  ClipboardList,
  ShieldCheck,
  Truck,
} from "lucide-react";

import whyRmc from "../assets/whyrmc.jpeg";

/* ========================================
   COMPANY INFORMATION
======================================== */

const company = {
  name: "VISAKHA RMC",
  legalName: "VISAKHA READY MIX CONCRETE LLP",
  phone: "+91 92987 55370",
  whatsapp: "919298755370",
  email: "sattiraju@visakharmc.com",
  gstin: "37ABDFV2421Q1ZR",
  address:
    "Ground Floor, Ass-41, 1-88, Peddipalem, Near HP Petrol Bunk, Anandapuram, Bheemunipatnam, Visakhapatnam, Andhra Pradesh - 531163",
};

const mapQuery = encodeURIComponent(
  "Peddipalem, Near HP Petrol Bunk, Anandapuram, Visakhapatnam, Andhra Pradesh 531163"
);

const mapUrl = `https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`;

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    description: "Sales & project enquiries",
    details: company.phone,
    link: `tel:+${company.whatsapp}`,
    action: "Make a Call",
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "Business & quotation enquiries",
    details: company.email,
    link: `mailto:${company.email}`,
    action: "Send an Email",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Us",
    description: "Connect with our team",
    details: company.phone,
    link: `https://wa.me/${company.whatsapp}`,
    action: "Start a Conversation",
    external: true,
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "Our business location",
    details: "Peddipalem, Anandapuram, Visakhapatnam",
    link: directionsUrl,
    action: "Get Directions",
    external: true,
  },
];

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectType: "",
  concreteGrade: "",
  quantity: "",
  deliveryDate: "",
  location: "",
  message: "",
};

/* ========================================
   CONTACT PAGE
======================================== */

export const Contact = () => {
  const [formData, setFormData] = useState(initialFormData);

  const fadeUp = {
    initial: { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  const inputClass =
    "w-full bg-[#F8FAFC] border border-gray-200 rounded-lg text-[#142B59] text-sm px-4 py-3.5 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all placeholder:text-gray-400";

  const labelClass =
    "block text-sm font-semibold text-[#142B59] mb-2";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ========================================
     WHATSAPP FORM SUBMISSION
  ======================================== */

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello VISAKHA RMC,

I would like to request a quotation for ready-mix concrete.

*CUSTOMER DETAILS*

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || "Not provided"}
Company: ${formData.company || "Individual"}

*PROJECT REQUIREMENTS*

Project Type: ${formData.projectType}
Concrete Grade: ${formData.concreteGrade || "To be discussed"}
Required Quantity: ${
      formData.quantity
        ? `${formData.quantity} m³`
        : "To be discussed"
    }
Expected Delivery Date: ${
      formData.deliveryDate || "Flexible"
    }
Project Location: ${formData.location}

*ADDITIONAL REQUIREMENTS*

${formData.message || "No additional requirements"}

Please share the quotation and availability.

Thank you.
    `.trim();

    const whatsappUrl = `https://wa.me/${
      company.whatsapp
    }?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div
      className="relative bg-white overflow-hidden"
      data-testid="contact-page"
    >
      {/* ========================================
          HERO SECTION
      ======================================== */}

      <section
        className="relative py-16 lg:py-24 bg-[#142B59] overflow-hidden"
        data-testid="contact-hero-section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `
              linear-gradient(
                90deg,
                rgba(10, 25, 52, 0.95),
                rgba(20, 43, 89, 0.65)
              ),
              url("${whyRmc}")
            `,
          }}
        />

        <div className="relative z-10 container mx-auto px-6 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            {/* Breadcrumb */}

            <div className="flex items-center gap-2 text-sm text-gray-300 mb-6">
              <Link
                to="/"
                className="hover:text-orange-400 transition-colors"
              >
                Home
              </Link>

              <ChevronRight size={15} />

              <span className="text-orange-400">
                Contact Us
              </span>
            </div>

            {/* Section Label */}

            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-1 bg-orange-500" />

              <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                Your Vision. Our Concrete.
              </span>
            </div>

            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight mb-5">
              Let's Build
              <br />

              <span className="text-orange-500">
                Together.
              </span>
            </h1>

            <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
              Planning your next construction project?
              Connect with VISAKHA RMC for ready-mix
              concrete enquiries, project requirements
              and quotations.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#quotation-form"
                className="group inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3.5 rounded-lg font-heading font-bold text-sm transition-all duration-300"
              >
                Request a Quote

                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>

              <a
                href={`tel:+${company.whatsapp}`}
                className="inline-flex items-center gap-3 border border-white/30 hover:bg-white/10 text-white px-6 py-3.5 rounded-lg font-heading font-bold text-sm transition-colors"
              >
                <Phone size={18} />

                Call Us
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500" />
      </section>

      {/* ========================================
          CONTACT INFORMATION CARDS
      ======================================== */}

      <section
        className="py-12 lg:py-16 bg-[#F8FAFC]"
        data-testid="contact-info-section"
      >
        <div className="container mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;

              return (
                <motion.a
                  key={info.title}
                  href={info.link}
                  target={
                    info.external ? "_blank" : undefined
                  }
                  rel={
                    info.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  {...fadeUp}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -5 }}
                  className="group relative flex flex-col overflow-hidden bg-white border border-gray-200 rounded-xl p-6 hover:border-orange-400 hover:shadow-lg transition-all duration-300"
                  data-testid={`contact-info-${index}`}
                >
                  {/* Animated Top Border */}

                  <div className="absolute top-0 left-0 h-1 w-0 bg-orange-500 group-hover:w-full transition-all duration-500" />

                  {/* Icon */}

                  <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-500 transition-colors">
                    <Icon className="w-7 h-7 text-orange-500 group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="font-heading font-bold text-lg text-[#142B59] mb-2">
                    {info.title}
                  </h3>

                  <p className="text-gray-500 text-xs mb-3">
                    {info.description}
                  </p>

                  <p className="text-[#142B59] font-semibold text-sm break-words leading-relaxed mb-5">
                    {info.details}
                  </p>

                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                    <span className="text-orange-600 text-xs font-bold">
                      {info.action}
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="text-orange-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================
          QUOTATION FORM & BUSINESS DETAILS
      ======================================== */}

      <section
        id="quotation-form"
        className="py-16 lg:py-20 bg-white scroll-mt-28"
        data-testid="contact-form-section"
      >
        <div className="container mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">

            {/* ========================================
                LEFT SIDE - QUOTATION FORM
            ======================================== */}

            <motion.div
              {...fadeUp}
              className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-1 bg-orange-500" />

                <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                  Project Enquiry
                </span>
              </div>

              <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#142B59] leading-tight mb-3">
                Request a{" "}

                <span className="text-orange-500">
                  Quotation
                </span>
              </h2>

              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                Share your project requirements with us
                to discuss suitable concrete solutions,
                pricing and delivery availability.
              </p>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-testid="contact-form"
              >
                {/* Customer Details Heading */}

                <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                  <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center">
                    <UserRound
                      size={19}
                      className="text-orange-500"
                    />
                  </div>

                  <h3 className="font-heading font-bold text-base text-[#142B59]">
                    Customer Details
                  </h3>
                </div>

                {/* Name & Phone */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className={labelClass}
                    >
                      Full Name *
                    </label>

                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      data-testid="contact-form-name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className={labelClass}
                    >
                      Mobile Number *
                    </label>

                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter mobile number"
                      autoComplete="tel"
                      pattern="[+]?[0-9() -]{10,18}"
                      data-testid="contact-form-phone"
                    />
                  </div>
                </div>

                {/* Email & Company */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className={labelClass}
                    >
                      Email Address
                    </label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="your@email.com"
                      autoComplete="email"
                      data-testid="contact-form-email"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className={labelClass}
                    >
                      Company Name
                    </label>

                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Company name (optional)"
                      autoComplete="organization"
                      data-testid="contact-form-company"
                    />
                  </div>
                </div>

                {/* Project Requirements Heading */}

                <div className="flex items-center gap-3 pt-3 pb-3 border-b border-gray-200">
                  <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center">
                    <ClipboardList
                      size={19}
                      className="text-orange-500"
                    />
                  </div>

                  <h3 className="font-heading font-bold text-base text-[#142B59]">
                    Project Requirements
                  </h3>
                </div>

                {/* Project Type & Concrete Grade */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="projectType"
                      className={labelClass}
                    >
                      Project Type *
                    </label>

                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">
                        Select project type
                      </option>

                      <option value="Residential Construction">
                        Residential Construction
                      </option>

                      <option value="Commercial Construction">
                        Commercial Construction
                      </option>

                      <option value="Industrial Construction">
                        Industrial Construction
                      </option>

                      <option value="Infrastructure Development">
                        Infrastructure Development
                      </option>

                      <option value="High-Rise Building">
                        High-Rise Building
                      </option>

                      <option value="Foundation & Structural Works">
                        Foundation & Structural Works
                      </option>

                      <option value="Other">
                        Other
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="concreteGrade"
                      className={labelClass}
                    >
                      Required Concrete Grade
                    </label>

                    <select
                      id="concreteGrade"
                      name="concreteGrade"
                      value={formData.concreteGrade}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">
                        Select required grade
                      </option>

                      {[
                        "M10",
                        "M15",
                        "M20",
                        "M25",
                        "M30",
                        "M35",
                        "M40",
                        "M45",
                        "M50",
                        "Custom Mix Design",
                        "Need Technical Assistance",
                      ].map((grade) => (
                        <option
                          key={grade}
                          value={grade}
                        >
                          {grade}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Quantity & Delivery Date */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quantity"
                      className={labelClass}
                    >
                      Required Quantity (m³)
                    </label>

                    <input
                      type="number"
                      id="quantity"
                      name="quantity"
                      min="0.1"
                      step="0.1"
                      value={formData.quantity}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Eg: 25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="deliveryDate"
                      className={labelClass}
                    >
                      Expected Delivery Date
                    </label>

                    <input
                      type="date"
                      id="deliveryDate"
                      name="deliveryDate"
                      min={new Date().toLocaleDateString(
                        "en-CA"
                      )}
                      value={formData.deliveryDate}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Project Location */}

                <div>
                  <label
                    htmlFor="location"
                    className={labelClass}
                  >
                    Project Location *
                  </label>

                  <input
                    type="text"
                    id="location"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Enter construction site location"
                  />
                </div>

                {/* Additional Requirements */}

                <div>
                  <label
                    htmlFor="message"
                    className={labelClass}
                  >
                    Additional Requirements
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className={`${inputClass} resize-y`}
                    placeholder="Tell us about your concrete requirements, pumping needs or project specifications..."
                    data-testid="contact-form-message"
                  />
                </div>

                {/* Information Note */}

                <div className="flex items-start gap-3 bg-orange-50 border border-orange-100 rounded-lg p-4">
                  <MessageCircle
                    size={20}
                    className="text-orange-500 flex-shrink-0 mt-0.5"
                  />

                  <p className="text-gray-600 text-xs leading-relaxed">
                    Your enquiry will open in WhatsApp
                    with all the entered details.
                    Review your information and press
                    Send to share it with our team.
                  </p>
                </div>

                {/* Submit Button */}

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className="group w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-lg font-heading font-bold text-sm flex items-center justify-center gap-3 transition-all duration-300"
                  data-testid="contact-form-submit"
                >
                  <MessageCircle size={21} />

                  Send Enquiry via WhatsApp

                  <ArrowRight
                    size={19}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </motion.button>

                <p className="text-center text-xs text-gray-500">
                  Concrete grades, pricing and delivery
                  are subject to confirmation.
                </p>
              </form>
            </motion.div>

            {/* ========================================
                RIGHT SIDE - BUSINESS INFORMATION
            ======================================== */}

            <motion.div
              {...fadeUp}
              className="lg:col-span-2 space-y-6"
            >
              {/* Company Information Card */}

              <div className="relative overflow-hidden bg-[#142B59] rounded-2xl p-7 lg:p-8">

                <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border-[35px] border-white/5" />

                <div className="relative z-10">

                  <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-5">
                    <Building2
                      size={28}
                      className="text-orange-400"
                    />
                  </div>

                  <p className="text-orange-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
                    Corporate Information
                  </p>

                  <h3 className="font-heading font-black text-2xl text-white leading-tight mb-3">
                    VISAKHA READY MIX
                    <br />
                    CONCRETE LLP
                  </h3>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    Building Strength.
                    Delivering Excellence.
                  </p>

                  <div className="space-y-5">

                    <div className="border-b border-white/10 pb-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">
                        GST Registration Number
                      </p>

                      <div className="flex items-center gap-2">
                        <FileCheck
                          size={19}
                          className="text-orange-400"
                        />

                        <p className="text-white font-semibold text-sm">
                          {company.gstin}
                        </p>
                      </div>
                    </div>

                    <div className="border-b border-white/10 pb-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">
                        Business Constitution
                      </p>

                      <p className="text-white font-medium text-sm">
                        Limited Liability Partnership
                        (LLP)
                      </p>
                    </div>

                    <div className="border-b border-white/10 pb-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">
                        Designated Partners
                      </p>

                      <div className="space-y-3">
                        {[
                          "Sattiraju Merugu",
                          "Bhooloka Vasupalli",
                        ].map((partner) => (
                          <div
                            key={partner}
                            className="flex items-center gap-3"
                          >
                            <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center">
                              <UserRound
                                size={18}
                                className="text-orange-400"
                              />
                            </div>

                            <div>
                              <p className="text-white text-sm font-semibold">
                                {partner}
                              </p>

                              <p className="text-gray-400 text-xs mt-1">
                                Designated Partner
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">
                        Registered Address
                      </p>

                      <div className="flex items-start gap-3">
                        <MapPin
                          size={20}
                          className="text-orange-400 flex-shrink-0 mt-1"
                        />

                        <p className="text-gray-200 text-sm leading-relaxed">
                          {company.address}
                        </p>
                      </div>
                    </div>

                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10">
                    <Link
                      to="/about"
                      className="group inline-flex items-center gap-3 text-orange-400 hover:text-white text-sm font-semibold transition-colors"
                    >
                      Learn More About Us

                      <ArrowRight
                        size={17}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  </div>

                </div>
              </div>

              {/* ========================================
                  GOOGLE MAP
              ======================================== */}

              <div
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden"
                data-testid="map-container"
              >
                <div className="p-6">

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                      <MapPin
                        size={21}
                        className="text-orange-500"
                      />
                    </div>

                    <h3 className="font-heading font-bold text-xl text-[#142B59]">
                      Find Our Location
                    </h3>
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    Peddipalem, Anandapuram,
                    Visakhapatnam, Andhra Pradesh.
                  </p>

                </div>

                <div className="h-[300px] bg-gray-100">
                  <iframe
                    src={mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="VISAKHA RMC Business Area"
                  />
                </div>

                <div className="p-5">

                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 bg-[#F8FAFC] border border-gray-200 hover:border-orange-500 text-[#142B59] hover:text-orange-500 px-5 py-3.5 rounded-lg text-sm font-semibold transition-all"
                  >
                    <span className="flex items-center gap-2">
                      <MapPin size={18} />

                      Get Directions
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </a>

                </div>
              </div>

              {/* Quick Contact Card */}

              <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-6">

                <h3 className="font-heading font-bold text-xl text-[#142B59] mb-2">
                  Need Assistance?
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                  Speak with our team to discuss your
                  concrete requirements and project
                  enquiries.
                </p>

                <a
                  href={`tel:+${company.whatsapp}`}
                  className="flex items-center gap-3 text-[#142B59] hover:text-orange-500 transition-colors mb-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                    <Phone
                      size={19}
                      className="text-orange-500"
                    />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Call Our Team
                    </p>

                    <p className="font-bold text-sm">
                      {company.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-3 text-[#142B59] hover:text-orange-500 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <Mail
                      size={19}
                      className="text-orange-500"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-500">
                      Email Our Team
                    </p>

                    <p className="font-bold text-sm break-all">
                      {company.email}
                    </p>
                  </div>
                </a>

              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* ========================================
          BOTTOM TRUST SECTION
      ======================================== */}

      <section className="py-10 bg-[#F8FAFC] border-t border-gray-200">
        <div className="container mx-auto px-6 lg:px-20">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

            {[
              {
                icon: ShieldCheck,
                title: "Quality Focused",
                description: "Strength and consistency",
              },
              {
                icon: Truck,
                title: "Reliable Supply",
                description: "Project-focused delivery planning",
              },
              {
                icon: FileCheck,
                title: "GST Registered",
                description: company.gstin,
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`flex items-center justify-center gap-4 ${
                    index === 1
                      ? "sm:border-x border-gray-200"
                      : ""
                  }`}
                >
                  <Icon
                    size={30}
                    className="text-orange-500 flex-shrink-0"
                  />

                  <div>
                    <p className="font-heading font-bold text-sm text-[#142B59]">
                      {item.title}
                    </p>

                    <p className="text-gray-500 text-xs mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

    </div>
  );
};