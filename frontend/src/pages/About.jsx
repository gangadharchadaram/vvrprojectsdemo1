import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Building2,
  ShieldCheck,
  Users,
  MapPin,
  FileCheck,
  Target,
  Eye,
  Truck,
  Handshake,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  UserRound,
  Factory,
  ChevronRight,
} from "lucide-react";

import whyRmc from "../assets/whyrmc.jpeg";

export const About = () => {
  const companyDetails = [
{
  icon: FileCheck,
  title: "GST Registered",
  description: "37ABDFV2421Q1ZR",
},
    {
      icon: Building2,
      title: "LLP",
      description: "Limited Liability Partnership",
    },
    {
      icon: Users,
      title: "2 Designated Partners",
      description: "Company Leadership",
    },
    {
      icon: MapPin,
      title: "Visakhapatnam",
      description: "Andhra Pradesh, India",
    },
  ];

  const partners = [
    {
      name: "Sattiraju Merugu",
      designation: "Designated Partner",
      state: "Andhra Pradesh",
      initials: "SM",
    },
    {
      name: "Bhooloka Vasupalli",
      designation: "Designated Partner",
      state: "Andhra Pradesh",
      initials: "BV",
    },
  ];

  const values = [
    {
      icon: ShieldCheck,
      title: "Quality First",
      description:
        "Committed to strength, durability and consistency in our concrete solutions.",
    },
    {
      icon: Truck,
      title: "Reliability",
      description:
        "Focused on dependable concrete supply and coordinated delivery.",
    },
    {
      icon: Handshake,
      title: "Integrity",
      description:
        "Building lasting business relationships through transparency and trust.",
    },
    {
      icon: Users,
      title: "Customer Commitment",
      description:
        "Understanding customer requirements and supporting their construction goals.",
    },
  ];

 const businessInformation = [
  {
    label: "Legal Name",
    value: "VISAKHA READY MIX CONCRETE LLP",
  },
  {
    label: "Brand Name",
    value: "VISAKHA RMC",
  },
  {
    label: "Business Constitution",
    value: "Limited Liability Partnership (LLP)",
  },
  {
    label: "GSTIN",
    value: "37ABDFV2421Q1ZR",
  },
  {
    label: "GST Registration",
    value: "GST Registered",
  },
  {
    label: "Nature of Business",
    value: "Ready-Mix Concrete Solutions",
  },
  {
    label: "Designated Partners",
    value: "Sattiraju Merugu & Bhooloka Vasupalli",
  },
  {
    label: "State",
    value: "Andhra Pradesh, India",
  },
  {
    label: "Official Email",
    value: "sattiraju@visakharmc.com",
  },
  {
    label: "Contact Number",
    value: "+91 92987 55370",
  },
];

  const address =
    "Ground Floor, Ass-41, 1-88, Peddipalem, Near HP Petrol Bunk, Anandapuram, Bheemunipatnam, Visakhapatnam, Andhra Pradesh - 531163";

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address
  )}`;

  const fadeUp = {
    initial: { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <div
      className="relative bg-white overflow-hidden"
      data-testid="about-page"
    >
      {/* ========================================
          HERO SECTION
      ======================================== */}

      <section
        className="relative py-16 lg:py-24 bg-[#142B59] overflow-hidden"
        data-testid="about-hero-section"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `
              linear-gradient(
                90deg,
                rgba(10, 25, 52, 0.95),
                rgba(20, 43, 89, 0.75)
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
                About Us
              </span>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-1 bg-orange-500" />

              <span className="text-orange-400 font-technical text-xs font-bold uppercase tracking-[0.2em]">
                Know Our Company
              </span>
            </div>

            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight uppercase mb-5">
              About{" "}
              <span className="text-orange-500">
                VISAKHA RMC
              </span>
            </h1>

            <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl">
              Building strength through quality concrete,
              dependable service and a commitment to a
              stronger tomorrow.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-1 bg-orange-500" />
      </section>

      {/* ========================================
          COMPANY CREDENTIALS
      ======================================== */}

      <section
        className="bg-[#F8FAFC] border-b border-gray-200"
        data-testid="achievements-section"
      >
        <div className="container mx-auto px-6 lg:px-20 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {companyDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  {...fadeUp}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 p-4 bg-white border border-gray-200 rounded-xl"
                  data-testid={`achievement-card-${index}`}
                >
                  <div className="w-12 h-12 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0">
                    <Icon
                      size={24}
                      className="text-orange-500"
                    />
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-sm sm:text-base text-[#142B59] mb-1">
                      {item.title}
                    </h3>

                    <p className="text-xs text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================
          COMPANY OVERVIEW
      ======================================== */}

      <section
        className="py-16 lg:py-24 bg-white"
        data-testid="company-overview-section"
      >
        <div className="container mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Company Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-orange-100 rounded-2xl hidden lg:block" />

              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={whyRmc}
                  alt="Ready-mix concrete batching plant"
                  className="w-full h-[350px] lg:h-[480px] object-cover"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#142B59]/90 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <div className="w-10 h-1 bg-orange-500 mb-4" />

                  <h3 className="font-heading font-black text-2xl text-white uppercase">
                    Building Strength.
                  </h3>

                  <h3 className="font-heading font-black text-2xl text-orange-400 uppercase">
                    Delivering Excellence.
                  </h3>
                </div>
              </div>
            </motion.div>

            {/* Company Content */}
            <motion.div {...fadeUp}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-1 bg-orange-500" />

                <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                  Who We Are
                </span>
              </div>

              <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-[#142B59] tracking-tight mb-6">
                Strong Foundations.
                <br />

                <span className="text-orange-500">
                  Stronger Future.
                </span>
              </h2>

              <p className="text-gray-600 leading-relaxed mb-5">
                <strong className="text-[#142B59]">
                  VISAKHA READY MIX CONCRETE LLP
                </strong>
                , known as VISAKHA RMC, is a GST-registered
                ready-mix concrete business based in
                Anandapuram, Visakhapatnam, Andhra Pradesh.
              </p>

              <p className="text-gray-600 leading-relaxed mb-5">
                We are committed to providing dependable
                concrete solutions for residential, commercial,
                industrial and infrastructure construction
                requirements.
              </p>

              <p className="text-gray-600 leading-relaxed mb-7">
                Our approach is built around quality,
                consistency, customer satisfaction and
                responsible business practices. We aim to
                support construction projects with concrete
                solutions that contribute to strength,
                durability and long-term value.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Quality-focused concrete",
                  "Customer-first approach",
                  "Dependable supply",
                  "Professional service",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-orange-500 flex-shrink-0"
                    />

                    <span className="text-sm font-medium text-gray-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================
          VISION AND MISSION
      ======================================== */}

      <section
        className="py-16 lg:py-20 bg-[#F8FAFC]"
        data-testid="vision-mission-section"
      >
        <div className="container mx-auto px-6 lg:px-20">
          <motion.div
            {...fadeUp}
            className="text-center mb-10"
          >
            <p className="text-orange-500 font-technical font-bold text-xs uppercase tracking-[0.2em] mb-3">
              Our Purpose
            </p>

            <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#142B59] uppercase">
              Vision &{" "}
              <span className="text-orange-500">
                Mission
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Vision */}
            <motion.div
              {...fadeUp}
              className="relative bg-white border border-gray-200 rounded-xl p-8 lg:p-10 overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <Eye className="absolute -bottom-8 -right-8 w-44 h-44 text-gray-100" />

              <div className="relative">
                <div className="w-16 h-16 bg-orange-50 rounded-xl flex items-center justify-center mb-6">
                  <Eye
                    size={32}
                    className="text-orange-500"
                  />
                </div>

                <h3 className="font-heading font-bold text-2xl text-[#142B59] mb-4">
                  Our Vision
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  To become a trusted ready-mix concrete
                  solutions provider, recognized for quality,
                  reliability and customer satisfaction,
                  while contributing to stronger and more
                  sustainable construction.
                </p>
              </div>
            </motion.div>

            {/* Mission */}
            <motion.div
              {...fadeUp}
              className="relative bg-[#142B59] rounded-xl p-8 lg:p-10 overflow-hidden"
            >
              <Target className="absolute -bottom-8 -right-8 w-44 h-44 text-white/5" />

              <div className="relative">
                <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                  <Target
                    size={32}
                    className="text-orange-400"
                  />
                </div>

                <h3 className="font-heading font-bold text-2xl text-white mb-4">
                  Our Mission
                </h3>

                <p className="text-gray-300 leading-relaxed">
                  To deliver quality-focused concrete
                  solutions through responsible operations,
                  dependable service and a customer-centric
                  approach that supports the evolving needs
                  of the construction industry.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ========================================
          CORE VALUES
      ======================================== */}

      <section
        className="py-16 lg:py-24 bg-white"
        data-testid="core-values-section"
      >
        <div className="container mx-auto px-6 lg:px-20">
          <motion.div
            {...fadeUp}
            className="text-center mb-12"
          >
            <p className="text-orange-500 font-technical font-bold text-xs uppercase tracking-[0.2em] mb-3">
              What Defines Us
            </p>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase text-[#142B59] mb-4">
              Our Core{" "}
              <span className="text-orange-500">
                Values
              </span>
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide our business,
              relationships and commitment to construction.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  {...fadeUp}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group relative overflow-hidden bg-white border border-gray-200 rounded-xl p-6 hover:border-orange-400 hover:shadow-lg transition-all duration-300"
                >
                  <div className="absolute top-0 left-0 w-0 h-1 bg-orange-500 group-hover:w-full transition-all duration-500" />

                  <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-500 transition-colors">
                    <Icon className="w-7 h-7 text-orange-500 group-hover:text-white" />
                  </div>

                  <h3 className="font-heading font-bold text-lg text-[#142B59] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================
          LEADERSHIP SECTION
      ======================================== */}

      <section
        className="py-16 lg:py-24 bg-[#F8FAFC]"
        data-testid="leadership-section"
      >
        <div className="container mx-auto px-6 lg:px-20">
          <motion.div
            {...fadeUp}
            className="text-center mb-12"
          >
            <p className="text-orange-500 font-technical font-bold text-xs uppercase tracking-[0.2em] mb-3">
              Meet Our Leadership
            </p>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase text-[#142B59] mb-4">
              Our{" "}
              <span className="text-orange-500">
                Partners
              </span>
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              The designated partners of VISAKHA READY
              MIX CONCRETE LLP.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                {...fadeUp}
                transition={{ delay: index * 0.15 }}
                className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Partner Header */}
                <div className="relative h-28 bg-[#142B59] overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full border-[25px] border-white/5" />

                  <div className="absolute top-5 right-5">
                    <UserRound
                      size={26}
                      className="text-orange-400"
                    />
                  </div>
                </div>

                {/* Profile Content */}
                <div className="relative px-7 pb-8">
                  <div className="-mt-12 mb-5 w-24 h-24 rounded-xl border-4 border-white bg-orange-500 flex items-center justify-center shadow-md relative">
                    <span className="font-heading font-black text-3xl text-white">
                      {partner.initials}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-2xl text-[#142B59] mb-2">
                    {partner.name}
                  </h3>

                  <span className="inline-block bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-md mb-5">
                    {partner.designation}
                  </span>

                  <div className="space-y-4 border-t border-gray-100 pt-5">
                    <div className="flex items-start gap-3">
                      <Building2
                        size={18}
                        className="text-orange-500 flex-shrink-0 mt-1"
                      />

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
                      <MapPin
                        size={18}
                        className="text-orange-500"
                      />

                      <span className="text-sm text-gray-600">
                        {partner.state}, India
                      </span>
                    </div>
                  </div>
                </div>

                <div className="h-1 bg-orange-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          BUSINESS INFORMATION
      ======================================== */}

      <section
        className="py-16 lg:py-24 bg-white"
        data-testid="business-details-section"
      >
        <div className="container mx-auto px-6 lg:px-20">
          <motion.div
            {...fadeUp}
            className="text-center mb-12"
          >
            <p className="text-orange-500 font-technical font-bold text-xs uppercase tracking-[0.2em] mb-3">
              Corporate Profile
            </p>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase text-[#142B59] mb-4">
              Business{" "}
              <span className="text-orange-500">
                Information
              </span>
            </h2>

            <p className="text-gray-600">
              Official company and registration details.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Business Details Card */}
            <motion.div
              {...fadeUp}
              className="lg:col-span-2 bg-white border border-gray-200 rounded-xl overflow-hidden"
            >
              <div className="flex items-center gap-3 bg-[#142B59] px-6 py-5">
                <FileCheck
                  size={24}
                  className="text-orange-400"
                />

                <h3 className="font-heading font-bold text-lg text-white">
                  Company Registration Details
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2">
                {businessInformation.map((item) => (
                  <div
                    key={item.label}
                    className="p-6 border-b border-gray-100 sm:border-r"
                  >
                    <p className="font-technical text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                      {item.label}
                    </p>

                    <p className="font-heading font-semibold text-[#142B59] text-sm sm:text-base leading-relaxed">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Address Card */}
            <motion.div
              {...fadeUp}
              className="bg-[#F8FAFC] border border-gray-200 rounded-xl p-7 lg:p-8 flex flex-col"
            >
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-5">
                <MapPin
                  size={28}
                  className="text-orange-500"
                />
              </div>

              <h3 className="font-heading font-bold text-2xl text-[#142B59] mb-2">
                Business Address
              </h3>

              <div className="w-10 h-1 bg-orange-500 mb-6" />

              <p className="font-heading font-bold text-sm text-[#142B59] mb-3">
                VISAKHA READY MIX CONCRETE LLP
              </p>

              <address className="not-italic text-gray-600 text-sm leading-7">
                Ground Floor,
                <br />
                Ass-41, 1-88, Peddipalem,
                <br />
                Near HP Petrol Bunk,
                <br />
                Anandapuram,
                <br />
                Bheemunipatnam,
                <br />
                Visakhapatnam District,
                <br />
                Andhra Pradesh - 531163,
                <br />
                India.
              </address>

              <div className="mt-auto pt-7">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-5 py-4 rounded-lg font-heading font-bold text-sm transition-all duration-300"
                >
                  Get Directions

                  <ArrowUpRight
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================
          CONTACT CTA
      ======================================== */}

      <section
        className="py-12 lg:py-16 bg-[#F8FAFC]"
        data-testid="about-cta-section"
      >
        <div className="container mx-auto px-6 lg:px-20">
          <motion.div
            {...fadeUp}
            className="relative bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm"
          >
            <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-orange-500" />

            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 p-8 lg:p-10">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="w-16 h-16 rounded-xl bg-orange-50 flex items-center justify-center flex-shrink-0">
                  <Factory
                    size={32}
                    className="text-orange-500"
                  />
                </div>

                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#142B59] mb-2">
                    Let's Build Something{" "}
                    <span className="text-orange-500">
                      Stronger.
                    </span>
                  </h2>

                  <p className="text-gray-600 text-sm sm:text-base">
                    Connect with our team for your next
                    concrete requirement.
                  </p>
                </div>
              </div>

              <Link
                to="/contact"
                className="group w-full lg:w-auto inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-heading font-bold text-sm whitespace-nowrap transition-all duration-300"
              >
                Request a Quote

                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};