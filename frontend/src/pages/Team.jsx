import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Building2,
  UserRound,
  Users,
  ShieldCheck,
  Factory,
  Truck,
  Handshake,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ChevronRight,
  FileCheck,
  Target,
  HeartHandshake,
  BriefcaseBusiness,
  Settings,
} from "lucide-react";

import whyRmc from "../assets/whyrmc.jpeg";

/* ========================================
   LEADERSHIP DATA
======================================== */

const partners = [
  {
    member_id: "1",
    name: "Sattiraju Merugu",
    initials: "SM",
    role: "Designated Partner",
    state: "Andhra Pradesh",
    image_url: "/images/team/sattiraju.jpeg",
  },
  {
    member_id: "2",
    name: "Bhooloka Vasupalli",
    initials: "BV",
    role: "Designated Partner",
    state: "Andhra Pradesh",
    image_url: "/images/team/bhooloka.jpeg",
  },
];

/* ========================================
   OPERATIONAL FOCUS
======================================== */

const departments = [
  {
    icon: Factory,
    title: "Production & Operations",
    description:
      "Focused on concrete production, mix consistency and efficient operational planning.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "A quality-focused approach to material selection, concrete strength and durability.",
  },
  {
    icon: Truck,
    title: "Logistics & Delivery",
    description:
      "Coordinating concrete transportation and supply based on project requirements.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Relations",
    description:
      "Supporting customers with project enquiries, quotations and supply coordination.",
  },
  {
    icon: Settings,
    title: "Technical Support",
    description:
      "Understanding project specifications and concrete mix requirements.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Administration",
    description:
      "Supporting business operations, documentation and customer communication.",
  },
];

/* ========================================
   COMPANY VALUES
======================================== */

const values = [
  {
    icon: ShieldCheck,
    title: "Quality",
    description:
      "A commitment to strength, durability and consistency.",
  },
  {
    icon: Handshake,
    title: "Integrity",
    description:
      "Building relationships through transparency and trust.",
  },
  {
    icon: Users,
    title: "Teamwork",
    description:
      "Working together towards shared goals and better outcomes.",
  },
  {
    icon: Target,
    title: "Reliability",
    description:
      "Focused on dependable service and customer satisfaction.",
  },
];

export const Team = () => {
  const fadeUp = {
    initial: { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <div
      className="relative bg-white overflow-hidden"
      data-testid="team-page"
    >
      {/* ========================================
          HERO SECTION
      ======================================== */}

      <section
        className="relative py-16 lg:py-24 bg-[#142B59] overflow-hidden"
        data-testid="team-hero-section"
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
                Our Team
              </span>
            </div>

            {/* Section Label */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-1 bg-orange-500" />

              <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                The People Behind VISAKHA RMC
              </span>
            </div>

            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight mb-5">
              Meet Our
              <br />

              <span className="text-orange-500">
                Leadership
              </span>
            </h1>

            <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl">
              United by a shared vision of quality,
              reliability and excellence in ready-mix
              concrete solutions.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500" />
      </section>

      {/* ========================================
          COMPANY TRUST STRIP
      ======================================== */}

      <section className="bg-[#F8FAFC] border-b border-gray-200">
        <div className="container mx-auto px-6 lg:px-20 py-6">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

            <div className="flex items-center justify-center gap-3">
              <Users
                size={28}
                className="text-orange-500"
              />

              <div>
                <p className="font-heading font-bold text-sm text-[#142B59]">
                  2 Designated Partners
                </p>

                <p className="text-xs text-gray-500">
                  Shared Leadership
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 sm:border-x border-gray-200">
              <Building2
                size={28}
                className="text-orange-500"
              />

              <div>
                <p className="font-heading font-bold text-sm text-[#142B59]">
                  Registered LLP
                </p>

                <p className="text-xs text-gray-500">
                  VISAKHA READY MIX CONCRETE LLP
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <FileCheck
                size={28}
                className="text-orange-500"
              />

              <div>
                <p className="font-heading font-bold text-sm text-[#142B59]">
                  GST Registered
                </p>

                <p className="text-xs text-gray-500">
                  37ABDFV2421Q1ZR
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================
          TEAM OVERVIEW
      ======================================== */}

      <section
        className="py-16 lg:py-20 bg-white"
        data-testid="team-overview-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-1 bg-orange-500" />

              <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                Our People. Our Strength.
              </span>

              <div className="w-8 h-1 bg-orange-500" />
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#142B59] mb-5">
              Driven by Vision.
              <br />

              <span className="text-orange-500">
                Built on Commitment.
              </span>
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4">
              At VISAKHA RMC, we believe that strong
              businesses are built by people who share
              a common vision and commitment to excellence.
              Our leadership is focused on establishing
              a dependable ready-mix concrete business
              that supports the evolving needs of the
              construction industry.
            </p>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              With quality, integrity and customer
              satisfaction at the centre of our approach,
              we aim to build lasting relationships with
              builders, contractors, developers and
              construction professionals.
            </p>

          </motion.div>
        </div>
      </section>

      {/* ========================================
          LEADERSHIP SECTION
      ======================================== */}

      <section
        className="py-16 lg:py-20 bg-[#F8FAFC]"
        data-testid="team-category-management"
      >
        <div className="container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="text-center mb-12"
          >
            <p className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500 mb-3">
              Guiding Our Growth
            </p>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#142B59] mb-4">
              Our{" "}

              <span className="text-orange-500">
                Designated Partners
              </span>
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              The leadership behind VISAKHA READY MIX
              CONCRETE LLP.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">

            {partners.map((partner, index) => (
              <motion.article
                key={partner.member_id}
                {...fadeUp}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -5 }}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300"
                data-testid={`team-member-${index}`}
              >
                {/* Profile Image Area */}
                <div className="relative h-[280px] sm:h-[320px] bg-gradient-to-br from-[#142B59] to-[#25467D] overflow-hidden">

                  {/* Decorative Circles */}
                  <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border-[35px] border-white/5" />

                  <div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full border-[30px] border-white/5" />

                  {/* Default Profile Avatar */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">

                    <div className="w-32 h-32 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center mb-4">

                      <span className="font-heading font-black text-5xl text-white">
                        {partner.initials}
                      </span>

                    </div>

                    <span className="text-orange-400 text-xs font-bold uppercase tracking-[0.2em]">
                      VISAKHA RMC
                    </span>

                  </div>

                  {/* Actual Partner Image */}
                  {partner.image_url && (
                    <img
                      src={partner.image_url}
                      alt={partner.name}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display =
                          "none";
                      }}
                      className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                  )}

                  {/* Image Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142B59]/70 via-transparent to-transparent pointer-events-none" />

                  {/* Role Badge */}
                  <div className="absolute bottom-5 left-5 bg-orange-500 text-white px-4 py-2 rounded-md">

                    <div className="flex items-center gap-2">

                      <BriefcaseBusiness size={16} />

                      <span className="font-heading font-bold text-xs uppercase tracking-wider">
                        Leadership
                      </span>

                    </div>
                  </div>
                </div>

                {/* Partner Information */}
                <div className="p-7 lg:p-8">

                  <p className="text-orange-500 font-semibold text-xs uppercase tracking-[0.15em] mb-2">
                    {partner.role}
                  </p>

                  <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#142B59] mb-3">
                    {partner.name}
                  </h3>

                  <div className="w-12 h-1 bg-orange-500 rounded-full mb-5" />

                  <div className="space-y-4">

                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0">
                        <Building2
                          size={19}
                          className="text-orange-500"
                        />
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 mb-1">
                          Organization
                        </p>

                        <p className="text-sm font-semibold text-[#142B59]">
                          VISAKHA READY MIX CONCRETE LLP
                        </p>
                      </div>

                    </div>

                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0">
                        <UserRound
                          size={19}
                          className="text-orange-500"
                        />
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 mb-1">
                          Designation
                        </p>

                        <p className="text-sm font-semibold text-[#142B59]">
                          {partner.role}
                        </p>
                      </div>

                    </div>

                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0">
                        <MapPin
                          size={19}
                          className="text-orange-500"
                        />
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 mb-1">
                          State
                        </p>

                        <p className="text-sm font-semibold text-[#142B59]">
                          {partner.state}, India
                        </p>
                      </div>

                    </div>

                  </div>

                </div>
              </motion.article>
            ))}

          </div>
        </div>
      </section>

      {/* ========================================
          OPERATIONAL FOCUS
      ======================================== */}

      <section
        className="py-16 lg:py-24 bg-white"
        data-testid="team-departments-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="text-center mb-12"
          >
            <p className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500 mb-3">
              Working Together
            </p>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#142B59] mb-4">
              Our Operational{" "}

              <span className="text-orange-500">
                Focus
              </span>
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Bringing together the essential functions
              of a ready-mix concrete business to support
              quality production and customer service.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {departments.map((department, index) => {
              const Icon = department.icon;

              return (
                <motion.div
                  key={department.title}
                  {...fadeUp}
                  transition={{
                    delay: index * 0.08,
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden bg-white border border-gray-200 rounded-xl p-7 hover:border-orange-400 hover:shadow-lg transition-all duration-300"
                >
                  <div className="absolute top-0 left-0 w-0 h-1 bg-orange-500 group-hover:w-full transition-all duration-500" />

                  <div className="w-14 h-14 rounded-xl bg-orange-50 flex items-center justify-center mb-5 group-hover:bg-orange-500 transition-colors">

                    <Icon className="w-7 h-7 text-orange-500 group-hover:text-white transition-colors" />

                  </div>

                  <h3 className="font-heading font-bold text-lg text-[#142B59] mb-3">
                    {department.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {department.description}
                  </p>

                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ========================================
          CORE VALUES
      ======================================== */}

      <section
        className="relative py-16 lg:py-20 bg-[#142B59] overflow-hidden"
        data-testid="team-values-section"
      >
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border-[60px] border-white/5" />

        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full border-[60px] border-white/5" />

        <div className="relative container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="text-center mb-12"
          >
            <p className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-400 mb-3">
              What Defines Us
            </p>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase text-white mb-4">
              Our Core{" "}

              <span className="text-orange-500">
                Values
              </span>
            </h2>

            <p className="text-gray-300 max-w-2xl mx-auto">
              The principles that guide our decisions,
              relationships and commitment to customers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  {...fadeUp}
                  transition={{
                    delay: index * 0.1,
                  }}
                  className="group bg-white/5 border border-white/10 rounded-xl p-7 text-center hover:bg-white/10 hover:border-orange-500 transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-xl bg-orange-500/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-orange-500 transition-colors">

                    <Icon className="w-8 h-8 text-orange-400 group-hover:text-white transition-colors" />

                  </div>

                  <h3 className="font-heading font-bold text-xl text-white mb-3">
                    {value.title}
                  </h3>

                  <p className="text-gray-300 text-sm leading-relaxed">
                    {value.description}
                  </p>

                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ========================================
          CONTACT CTA
      ======================================== */}

      <section
        className="py-12 lg:py-16 bg-white"
        data-testid="join-team-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="relative grid grid-cols-1 lg:grid-cols-5 bg-[#F8FAFC] border border-gray-200 rounded-2xl overflow-hidden"
          >
            <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-orange-500 z-10" />

            {/* Left Content */}
            <div className="lg:col-span-3 p-8 lg:p-10 flex flex-col justify-center">

              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-1 bg-orange-500" />

                <span className="font-technical text-xs font-bold uppercase tracking-[0.15em] text-orange-500">
                  Together We Build
                </span>
              </div>

              <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#142B59] leading-tight mb-4">
                Connect With
                <br />

                <span className="text-orange-500">
                  Our Team.
                </span>
              </h2>

              <p className="text-gray-600 leading-relaxed max-w-xl mb-6">
                Have a business enquiry, project requirement
                or partnership opportunity? Connect with
                VISAKHA RMC and explore how we can work
                together to build a stronger future.
              </p>

              <div className="flex items-start gap-3">

                <MapPin
                  size={20}
                  className="text-orange-500 flex-shrink-0 mt-1"
                />

                <p className="text-sm text-gray-600 leading-relaxed">
                  Ground Floor, Ass-41, 1-88,
                  Peddipalem, Near HP Petrol Bunk,
                  Anandapuram, Bheemunipatnam,
                  Visakhapatnam, Andhra Pradesh -
                  531163.
                </p>

              </div>

            </div>

            {/* Right Contact Panel */}
            <div className="relative lg:col-span-2 bg-[#142B59] p-8 lg:p-10 overflow-hidden">

              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full border-[30px] border-white/5" />

              <div className="relative z-10">

                <h3 className="font-heading font-bold text-2xl text-white mb-2">
                  Get in Touch
                </h3>

                <p className="text-gray-300 text-sm mb-6">
                  We look forward to hearing from you.
                </p>

                {/* Phone */}
                <a
                  href="tel:+919298755370"
                  className="group flex items-center gap-3 mb-5"
                >
                  <div className="w-11 h-11 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-colors">

                    <Phone
                      size={20}
                      className="text-orange-400 group-hover:text-white"
                    />

                  </div>

                  <div>
                    <p className="text-gray-400 text-xs mb-1">
                      Call Us
                    </p>

                    <p className="text-white font-semibold text-sm">
                      +91 92987 55370
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:sattiraju@visakharmc.com"
                  className="group flex items-center gap-3 mb-7"
                >
                  <div className="w-11 h-11 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-colors">

                    <Mail
                      size={20}
                      className="text-orange-400 group-hover:text-white"
                    />

                  </div>

                  <div className="min-w-0">
                    <p className="text-gray-400 text-xs mb-1">
                      Email Us
                    </p>

                    <p className="text-white font-semibold text-sm break-all">
                      sattiraju@visakharmc.com
                    </p>
                  </div>
                </a>

                {/* Contact Button */}
                <Link
                  to="/contact"
                  className="group flex items-center justify-between gap-3 bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-lg font-heading font-bold text-sm transition-all duration-300"
                  data-testid="team-contact-button"
                >
                  Contact Our Team

                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>

                <div className="mt-6 pt-5 border-t border-white/10">

                  <p className="text-xs text-gray-300">
                    VISAKHA READY MIX CONCRETE LLP
                  </p>

                  <p className="text-xs text-orange-400 font-semibold mt-2">
                    GSTIN: 37ABDFV2421Q1ZR
                  </p>

                </div>

              </div>
            </div>

          </motion.div>
        </div>
      </section>

    </div>
  );
};