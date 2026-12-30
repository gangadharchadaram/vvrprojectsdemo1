import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Truck,
  Construction,
  Settings,
  Factory,
  ShieldCheck,
  Clock,
  Building2,
  House,
  HardHat,
  Layers,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Phone,
  Mail,
  ClipboardList,
  MessageSquare,
  Handshake,
  FileCheck,
  MapPin,
} from "lucide-react";

import whyRmc from "../assets/whyrmc.jpeg";

export const Services = () => {
  const mainServices = [
    {
      icon: Truck,
      title: "Ready-Mix Concrete",
      description:
        "Quality-focused ready-mix concrete solutions for residential, commercial and industrial construction requirements.",
      features: [
        "Residential construction",
        "Commercial developments",
        "Structural concrete",
        "Foundation and slab works",
      ],
    },
    {
      icon: Construction,
      title: "Concrete Pumping",
      description:
        "Concrete placement solutions designed to support efficient construction at different project locations.",
      features: [
        "Slab concreting",
        "Column and beam works",
        "Foundation placement",
        "High-rise construction requirements",
      ],
    },
    {
      icon: Settings,
      title: "Customized Mix Designs",
      description:
        "Concrete mix solutions based on project specifications, structural requirements and desired performance.",
      features: [
        "Project-specific requirements",
        "Concrete grade selection",
        "Workability requirements",
        "Strength and durability",
      ],
    },
    {
      icon: Factory,
      title: "Bulk Concrete Supply",
      description:
        "Concrete supply solutions for large-scale construction projects and infrastructure developments.",
      features: [
        "Commercial projects",
        "Industrial developments",
        "Large-volume requirements",
        "Infrastructure construction",
      ],
    },
    {
      icon: ShieldCheck,
      title: "Quality Assurance",
      description:
        "A quality-focused approach to concrete production, material selection and consistency.",
      features: [
        "Material quality",
        "Mix consistency",
        "Strength requirements",
        "Production quality control",
      ],
    },
    {
      icon: Clock,
      title: "Transportation & Delivery",
      description:
        "Coordinated concrete transportation and delivery planning to support construction schedules.",
      features: [
        "Delivery coordination",
        "Site-specific requirements",
        "Project scheduling",
        "Customer communication",
      ],
    },
  ];

  const capabilities = [
    {
      icon: ShieldCheck,
      title: "Quality First",
      description:
        "Focused on strength, durability and consistent concrete quality.",
    },
    {
      icon: Factory,
      title: "Precision Production",
      description:
        "A systematic approach to concrete production and mix requirements.",
    },
    {
      icon: Truck,
      title: "Reliable Supply",
      description:
        "Coordinated supply planning to support construction progress.",
    },
    {
      icon: Handshake,
      title: "Customer Commitment",
      description:
        "Dedicated communication and a customer-first approach.",
    },
  ];

  const industries = [
    {
      icon: House,
      title: "Residential",
      description: "Apartments, villas and individual houses.",
    },
    {
      icon: Building2,
      title: "Commercial",
      description: "Offices, shopping complexes and hotels.",
    },
    {
      icon: Factory,
      title: "Industrial",
      description: "Factories, warehouses and industrial facilities.",
    },
    {
      icon: Construction,
      title: "Infrastructure",
      description: "Roads, bridges and infrastructure developments.",
    },
    {
      icon: Building2,
      title: "High-Rise Buildings",
      description: "Multi-storey residential and commercial buildings.",
    },
    {
      icon: Layers,
      title: "Structural Works",
      description: "Foundations, slabs, beams and columns.",
    },
    {
      icon: HardHat,
      title: "Institutional Projects",
      description: "Schools, hospitals and public facilities.",
    },
    {
      icon: Settings,
      title: "Custom Projects",
      description: "Project-specific concrete requirements.",
    },
  ];

  const process = [
    {
      icon: MessageSquare,
      title: "Project Enquiry",
      description:
        "Share your construction requirements, location and expected concrete quantity.",
    },
    {
      icon: ClipboardList,
      title: "Requirement Analysis",
      description:
        "Discuss concrete grade, specifications, volume and delivery requirements.",
    },
    {
      icon: FileCheck,
      title: "Quotation & Planning",
      description:
        "Receive a quotation and coordinate the supply schedule.",
    },
    {
      icon: Truck,
      title: "Production & Delivery",
      description:
        "Coordinate concrete production and delivery based on the agreed requirements.",
    },
  ];

  const fadeUp = {
    initial: { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <div
      className="relative bg-white overflow-hidden"
      data-testid="services-page"
    >
      {/* ========================================
          HERO SECTION
      ======================================== */}

      <section
        className="relative py-16 lg:py-24 bg-[#142B59] overflow-hidden"
        data-testid="services-hero-section"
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
                Services
              </span>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-1 bg-orange-500" />

              <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                What We Offer
              </span>
            </div>

            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight mb-5">
              Ready-Mix Concrete
              <br />

              <span className="text-orange-500">
                Solutions
              </span>
            </h1>

            <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
              Dependable concrete solutions designed to
              support stronger foundations, modern
              construction and ambitious infrastructure
              developments.
            </p>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-7 py-4 rounded-lg font-heading font-bold text-sm uppercase tracking-wide transition-all duration-300"
            >
              Request a Quote

              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500" />
      </section>

      {/* ========================================
          COMPANY TRUST STRIP
      ======================================== */}

      <section className="bg-[#F8FAFC] border-b border-gray-200">
        <div className="container mx-auto px-6 lg:px-20 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

            <div className="flex items-center gap-3 justify-center">
              <FileCheck
                size={25}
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

            <div className="flex items-center gap-3 justify-center sm:border-x border-gray-200">
              <Building2
                size={25}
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

            <div className="flex items-center gap-3 justify-center">
              <MapPin
                size={25}
                className="text-orange-500"
              />

              <div>
                <p className="font-heading font-bold text-sm text-[#142B59]">
                  Based in Visakhapatnam
                </p>

                <p className="text-xs text-gray-500">
                  Anandapuram, Andhra Pradesh
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================
          MAIN SERVICES
      ======================================== */}

      <section
        className="py-16 lg:py-24 bg-white"
        data-testid="main-services-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          {/* Section Header */}
          <motion.div
            {...fadeUp}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-1 bg-orange-500" />

              <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                Our Expertise
              </span>

              <div className="w-8 h-1 bg-orange-500" />
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#142B59] mb-4">
              What We{" "}
              <span className="text-orange-500">
                Offer
              </span>
            </h2>

            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Concrete solutions designed around the
              diverse requirements of modern construction.
            </p>
          </motion.div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mainServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  {...fadeUp}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  whileHover={{ y: -5 }}
                  className="group relative flex flex-col overflow-hidden bg-white border border-gray-200 rounded-xl p-7 hover:border-orange-400 hover:shadow-xl transition-all duration-300"
                  data-testid={`service-card-${index}`}
                >
                  {/* Animated Border */}
                  <div className="absolute top-0 left-0 w-0 h-1 bg-orange-500 group-hover:w-full transition-all duration-500" />

                  {/* Service Number */}
                  <span className="absolute top-5 right-6 font-heading font-black text-5xl text-gray-100 group-hover:text-orange-100 transition-colors">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Icon */}
                  <div className="relative w-16 h-16 bg-orange-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-orange-500 group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="font-heading font-bold text-xl text-[#142B59] mb-3">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Service Features */}
                  <div className="border-t border-gray-100 pt-5 mt-auto">
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-orange-500 flex-shrink-0 mt-0.5"
                          />

                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Enquiry Link */}
                  <Link
                    to="/contact"
                    state={{ service: service.title }}
                    className="inline-flex items-center gap-2 mt-6 font-heading font-bold text-sm text-orange-500 hover:text-orange-600"
                  >
                    Enquire Now

                    <ArrowRight
                      size={17}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================
          CAPABILITIES SECTION
      ======================================== */}

      <section
        className="py-16 lg:py-20 bg-[#F8FAFC]"
        data-testid="capabilities-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="text-center mb-12"
          >
            <p className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500 mb-3">
              The VISAKHA Advantage
            </p>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase text-[#142B59] mb-4">
              Our{" "}
              <span className="text-orange-500">
                Capabilities
              </span>
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              Built around quality, reliability and a
              commitment to customer satisfaction.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;

              return (
                <motion.div
                  key={capability.title}
                  {...fadeUp}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-white border border-gray-200 rounded-xl p-7 text-center hover:border-orange-400 hover:shadow-lg transition-all duration-300"
                  data-testid={`capability-card-${index}`}
                >
                  <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-5 group-hover:bg-orange-500 transition-colors">
                    <Icon className="w-8 h-8 text-orange-500 group-hover:text-white" />
                  </div>

                  <h3 className="font-heading font-bold text-lg text-[#142B59] mb-3">
                    {capability.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {capability.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================
          CONSTRUCTION APPLICATIONS
      ======================================== */}

      <section
        className="py-16 lg:py-24 bg-white"
        data-testid="industries-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="text-center mb-12"
          >
            <p className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500 mb-3">
              Construction Applications
            </p>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase text-[#142B59] mb-4">
              Industries We{" "}
              <span className="text-orange-500">
                Serve
              </span>
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              Ready-mix concrete applications across
              different sectors of the construction industry.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <motion.div
                  key={industry.title}
                  {...fadeUp}
                  transition={{ delay: index * 0.06 }}
                  className="group relative overflow-hidden bg-[#F8FAFC] border border-gray-200 rounded-xl p-6 hover:bg-[#142B59] hover:border-[#142B59] transition-all duration-300"
                  data-testid={`industry-${index}`}
                >
                  <Icon className="absolute -bottom-5 -right-5 w-28 h-28 text-gray-200/50 group-hover:text-white/5" />

                  <div className="relative">
                    <div className="w-12 h-12 bg-white rounded-lg border border-gray-200 flex items-center justify-center mb-5 group-hover:bg-white/10 group-hover:border-white/10">
                      <Icon
                        size={24}
                        className="text-orange-500"
                      />
                    </div>

                    <h3 className="font-heading font-bold text-base text-[#142B59] group-hover:text-white mb-2 transition-colors">
                      {industry.title}
                    </h3>

                    <p className="text-gray-600 group-hover:text-gray-300 text-sm leading-relaxed transition-colors">
                      {industry.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================
          OUR WORK PROCESS
      ======================================== */}

      <section
        className="py-16 lg:py-24 bg-[#F8FAFC]"
        data-testid="process-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="text-center mb-14"
          >
            <p className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500 mb-3">
              How It Works
            </p>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase text-[#142B59] mb-4">
              Our Work{" "}
              <span className="text-orange-500">
                Process
              </span>
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              A straightforward approach from your initial
              enquiry to concrete supply and delivery.
            </p>
          </motion.div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Connecting Line */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] border-t-2 border-dashed border-orange-200" />

            {process.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  {...fadeUp}
                  transition={{ delay: index * 0.15 }}
                  className="relative text-center"
                >
                  <div className="relative w-20 h-20 rounded-full bg-white border-2 border-orange-200 shadow-sm flex items-center justify-center mx-auto mb-6">
                    <Icon
                      size={30}
                      className="text-orange-500"
                    />

                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#142B59] text-white font-heading font-bold text-xs flex items-center justify-center border-2 border-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-[#142B59] mb-3">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================
          CONTACT CTA SECTION
      ======================================== */}

      <section
        className="py-12 lg:py-16 bg-white"
        data-testid="services-cta-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="relative grid grid-cols-1 lg:grid-cols-5 bg-[#F8FAFC] border border-gray-200 rounded-2xl overflow-hidden"
          >
            {/* Orange Accent */}
            <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-orange-500 z-10" />

            {/* Left Content */}
            <div className="lg:col-span-3 p-8 lg:p-10 flex flex-col justify-center">

              <p className="font-technical text-xs font-bold uppercase tracking-[0.15em] text-orange-500 mb-4">
                Let's Build Together
              </p>

              <h2 className="font-heading font-black text-3xl sm:text-4xl leading-tight text-[#142B59] mb-4">
                Need Concrete for
                <br />

                <span className="text-orange-500">
                  Your Next Project?
                </span>
              </h2>

              <p className="text-gray-600 leading-relaxed max-w-xl mb-7">
                Share your project requirements with our
                team. We will discuss your concrete grade,
                quantity, pricing and delivery requirements
                to help you plan your construction.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="text-orange-500"
                  />

                  <span className="text-sm text-gray-600">
                    GST Registered
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="text-orange-500"
                  />

                  <span className="text-sm text-gray-600">
                    Customer Support
                  </span>
                </div>
              </div>
            </div>

            {/* Right Contact Panel */}
            <div className="lg:col-span-2 bg-[#142B59] p-8 lg:p-10 flex flex-col justify-center">

              <h3 className="font-heading font-bold text-2xl text-white mb-2">
                Get in Touch
              </h3>

              <p className="text-gray-300 text-sm mb-6">
                Discuss your concrete requirements with us.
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

              {/* Quotation Button */}
              <Link
                to="/contact"
                className="group flex items-center justify-between gap-3 bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-lg font-heading font-bold text-sm transition-all duration-300"
                data-testid="services-contact-button"
              >
                Request a Quote

                <ArrowUpRight
                  size={20}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </Link>

            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};