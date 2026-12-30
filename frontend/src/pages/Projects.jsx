import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  MapPin,
  Calendar,
  Building2,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  Factory,
  Handshake,
  Phone,
  Mail,
  HardHat,
  Layers,
  LayoutGrid,
  House,
  Construction,
} from "lucide-react";

import whyRmc from "../assets/whyrmc.jpeg";

/* ========================================
   PROJECT DATA
======================================== */

const sampleProjects = [
  {
    project_id: "1",
    title: "Residential Construction",
    description:
      "Ready-mix concrete solutions for individual houses, villas, apartments and residential developments.",
    category: "Residential",
    image_url: "/images/projects/residential.jpg",
    applications: "Foundations, slabs, columns and beams",
    icon: House,
  },
  {
    project_id: "2",
    title: "Commercial Developments",
    description:
      "Concrete solutions for modern commercial spaces, office buildings, shopping complexes and hotels.",
    category: "Commercial",
    image_url: "/images/projects/commercial.jpg",
    applications: "Structural works and commercial flooring",
    icon: Building2,
  },
  {
    project_id: "3",
    title: "Industrial Construction",
    description:
      "Concrete solutions for factories, manufacturing facilities, warehouses and industrial developments.",
    category: "Industrial",
    image_url: "/images/projects/industrial.jpg",
    applications: "Industrial flooring and foundations",
    icon: Factory,
  },
  {
    project_id: "4",
    title: "Infrastructure Development",
    description:
      "Ready-mix concrete applications for roads, bridges and public infrastructure construction.",
    category: "Infrastructure",
    image_url: "/images/projects/infrastructure.jpg",
    applications: "Roads, bridges and civil structures",
    icon: Construction,
  },
  {
    project_id: "5",
    title: "High-Rise Buildings",
    description:
      "Concrete solutions for multi-storey buildings with project-specific strength and structural requirements.",
    category: "Residential",
    image_url: "/images/projects/highrise.jpg",
    applications: "Columns, beams and elevated slabs",
    icon: Building2,
  },
  {
    project_id: "6",
    title: "Foundation & Structural Works",
    description:
      "Concrete applications for strong foundations and durable structural components across construction projects.",
    category: "Structural",
    image_url: "/images/projects/foundation.jpg",
    applications: "Footings, raft foundations and retaining walls",
    icon: Layers,
  },
];

/* ========================================
   COMPANY COMMITMENTS
======================================== */

const commitments = [
  {
    icon: ShieldCheck,
    title: "Quality Focused",
    description:
      "Committed to strength, durability and concrete consistency.",
  },
  {
    icon: Truck,
    title: "Reliable Supply",
    description:
      "Coordinated concrete supply based on project requirements.",
  },
  {
    icon: Factory,
    title: "Precision Production",
    description:
      "Focused on consistent production and mix specifications.",
  },
  {
    icon: Handshake,
    title: "Customer Commitment",
    description:
      "Professional communication and customer-focused service.",
  },
];

export const Projects = () => {
  const [filter, setFilter] = useState("All");

  const projects = sampleProjects;

  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === filter
        );

  const fadeUp = {
    initial: { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <div
      className="relative bg-white overflow-hidden"
      data-testid="projects-page"
    >
      {/* ========================================
          HERO SECTION
      ======================================== */}

      <section
        className="relative py-16 lg:py-24 bg-[#142B59] overflow-hidden"
        data-testid="projects-hero-section"
      >
        {/* Background Image */}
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
                Projects
              </span>
            </div>

            {/* Section Label */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-1 bg-orange-500" />

              <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                Building a Stronger Tomorrow
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white mb-5">
              Concrete for
              <br />

              <span className="text-orange-500">
                Every Project
              </span>
            </h1>

            {/* Description */}
            <p className="text-gray-200 text-base sm:text-lg max-w-2xl leading-relaxed">
              From residential foundations to ambitious
              infrastructure developments, discover how
              ready-mix concrete supports stronger and
              more durable construction.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500" />
      </section>

      {/* ========================================
          PROJECT INTRODUCTION
      ======================================== */}

      <section className="pt-16 lg:pt-20 bg-white">
        <div className="container mx-auto px-6 lg:px-20">
          <motion.div
            {...fadeUp}
            className="text-center mb-10"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-1 bg-orange-500" />

              <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                Construction Applications
              </span>

              <div className="w-8 h-1 bg-orange-500" />
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#142B59] mb-4">
              Explore Our{" "}
              <span className="text-orange-500">
                Project Solutions
              </span>
            </h2>

            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Discover concrete applications across
              residential, commercial, industrial and
              infrastructure construction.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ========================================
          FILTER SECTION
      ======================================== */}

      <section
        className="pb-8 bg-white"
        data-testid="filter-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          <div className="flex flex-wrap items-center justify-center gap-3">

            {categories.map((category) => (
              <motion.button
                key={category}
                whileTap={{ scale: 0.96 }}
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg font-heading font-semibold text-sm transition-all duration-300 ${
                  filter === category
                    ? "bg-[#142B59] text-white shadow-md"
                    : "bg-[#F8FAFC] border border-gray-200 text-gray-600 hover:border-orange-500 hover:text-orange-500"
                }`}
                data-testid={`filter-button-${category.toLowerCase()}`}
              >
                {category === "All" && (
                  <LayoutGrid size={16} />
                )}

                {category === "All"
                  ? "All Projects"
                  : category}
              </motion.button>
            ))}

          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between border-b border-gray-200 mt-8 pb-4">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-bold text-[#142B59]">
                {filteredProjects.length}
              </span>{" "}
              construction applications
            </p>

            <span className="hidden sm:block text-xs font-semibold uppercase tracking-wider text-orange-500">
              VISAKHA RMC
            </span>
          </div>

        </div>
      </section>

      {/* ========================================
          PROJECTS GRID
      ======================================== */}

      <section
        className="pb-16 lg:pb-24 bg-white"
        data-testid="projects-grid-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          {filteredProjects.length === 0 ? (
            <div className="text-center py-20">

              <Construction
                size={48}
                className="text-orange-300 mx-auto mb-4"
              />

              <h3 className="font-heading font-bold text-xl text-[#142B59] mb-2">
                No Projects Found
              </h3>

              <p className="text-gray-500 mb-5">
                Try selecting a different category.
              </p>

              <button
                onClick={() => setFilter("All")}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
              >
                View All Projects
              </button>

            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((project, index) => {
                const Icon = project.icon || Building2;

                return (
                  <motion.article
                    layout
                    key={project.project_id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.06,
                    }}
                    whileHover={{ y: -5 }}
                    className="group flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-orange-300 hover:shadow-xl transition-all duration-300"
                    data-testid={`project-card-${index}`}
                  >
                    {/* Project Image */}
                    <div className="relative h-56 sm:h-60 overflow-hidden bg-[#142B59]">

                      <img
                        src={project.image_url}
                        alt={`Illustrative ${project.title.toLowerCase()}`}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = whyRmc;
                        }}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />

                      {/* Image Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#142B59]/80 via-transparent to-transparent" />

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-2 rounded-md shadow-sm">
                        <span className="font-technical text-xs font-bold uppercase tracking-wider">
                          {project.category}
                        </span>
                      </div>

                      {/* Image Label */}
                      <div className="absolute bottom-4 left-4">
                        <span className="text-xs font-medium text-white bg-black/40 px-3 py-1.5 rounded-md">
                          Illustrative Application
                        </span>
                      </div>

                      {/* Icon */}
                      <div className="absolute bottom-4 right-4 w-11 h-11 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center">
                        <Icon
                          size={22}
                          className="text-white"
                        />
                      </div>

                    </div>

                    {/* Project Content */}
                    <div className="p-6 flex flex-col flex-1">

                      <h3 className="font-heading font-bold text-xl text-[#142B59] mb-3 group-hover:text-orange-500 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-gray-600 text-sm leading-relaxed mb-5">
                        {project.description}
                      </p>

                      {/* Application Information */}
                      <div className="bg-[#F8FAFC] rounded-lg p-4 mb-5">

                        <div className="flex items-start gap-3">

                          <HardHat
                            size={19}
                            className="text-orange-500 flex-shrink-0 mt-0.5"
                          />

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                              Concrete Applications
                            </p>

                            <p className="text-sm font-medium text-[#142B59] leading-relaxed">
                              {project.applications}
                            </p>
                          </div>

                        </div>
                      </div>

                      {/* Actual Project Information */}
                      {(project.client ||
                        project.location ||
                        project.completed_date) && (
                        <div className="space-y-3 mb-5">

                          {project.client && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Building2
                                size={16}
                                className="text-orange-500"
                              />

                              {project.client}
                            </div>
                          )}

                          {project.location && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <MapPin
                                size={16}
                                className="text-orange-500"
                              />

                              {project.location}
                            </div>
                          )}

                          {project.completed_date && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Calendar
                                size={16}
                                className="text-orange-500"
                              />

                              Completed:{" "}
                              {project.completed_date}
                            </div>
                          )}

                        </div>
                      )}

                      {/* Enquiry Link */}
                      <div className="mt-auto pt-5 border-t border-gray-100">

                        <Link
                          to="/contact"
                          state={{
                            projectType: project.title,
                          }}
                          className="group/link flex items-center justify-between gap-3 text-sm font-heading font-bold text-[#142B59] hover:text-orange-500 transition-colors"
                        >
                          Discuss Your Project

                          <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center group-hover/link:bg-orange-500 transition-colors">
                            <ArrowUpRight
                              size={18}
                              className="text-orange-500 group-hover/link:text-white"
                            />
                          </div>

                        </Link>

                      </div>

                    </div>

                  </motion.article>
                );
              })}
            </motion.div>
          )}

        </div>
      </section>

      {/* ========================================
          PROJECT COMMITMENT SECTION
      ======================================== */}

      <section
        className="py-16 lg:py-20 bg-[#F8FAFC]"
        data-testid="project-stats-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="text-center mb-12"
          >
            <p className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500 mb-3">
              Our Commitment
            </p>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#142B59] mb-4">
              Building With{" "}
              <span className="text-orange-500">
                Confidence
              </span>
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Every construction project deserves a
              strong foundation. Our approach is focused
              on quality, reliability and long-term value.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {commitments.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  {...fadeUp}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="group bg-white border border-gray-200 rounded-xl p-7 text-center hover:border-orange-400 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-orange-50 rounded-xl flex items-center justify-center mx-auto mb-5 group-hover:bg-orange-500 transition-colors">

                    <Icon className="w-8 h-8 text-orange-500 group-hover:text-white transition-colors" />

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
          CONTACT CTA SECTION
      ======================================== */}

      <section
        className="py-12 lg:py-16 bg-white"
        data-testid="projects-cta-section"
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

              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-1 bg-orange-500" />

                <span className="font-technical text-xs font-bold uppercase tracking-[0.15em] text-orange-500">
                  Your Vision. Our Concrete.
                </span>
              </div>

              <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#142B59] leading-tight mb-4">
                Planning Your
                <br />

                <span className="text-orange-500">
                  Next Construction Project?
                </span>
              </h2>

              <p className="text-gray-600 leading-relaxed max-w-xl mb-6">
                Whether you are building a home,
                commercial property or infrastructure
                development, connect with VISAKHA RMC
                to discuss your concrete requirements.
              </p>

              <div className="flex items-start gap-3">

                <MapPin
                  size={20}
                  className="text-orange-500 flex-shrink-0"
                />

                <p className="text-sm text-gray-600 leading-relaxed">
                  Peddipalem, Anandapuram,
                  Bheemunipatnam, Visakhapatnam,
                  Andhra Pradesh - 531163.
                </p>

              </div>
            </div>

            {/* Right Contact Panel */}
            <div className="relative lg:col-span-2 bg-[#142B59] p-8 lg:p-10 overflow-hidden">

              {/* Decorative Pattern */}
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full border-[30px] border-white/5" />

              <div className="relative z-10">

                <h3 className="font-heading font-bold text-2xl text-white mb-3">
                  Let's Build Together.
                </h3>

                <p className="text-gray-300 text-sm mb-6">
                  Get in touch for project enquiries
                  and concrete quotations.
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

                {/* CTA Button */}
                <Link
                  to="/contact"
                  className="group flex items-center justify-between gap-3 bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-lg font-heading font-bold text-sm transition-all duration-300"
                >
                  Request a Quote

                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>

                {/* GST Information */}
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