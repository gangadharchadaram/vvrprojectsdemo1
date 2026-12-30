import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle,CheckCircle2, Wrench, Shield, Users, Award, Construction, Clock, Building2, MapPin, ClipboardList, ArrowUpRight } from 'lucide-react';
import {
  ShieldCheck,
  Truck,
  Factory,
  Settings,
  IndianRupee,
  Handshake,
} from "lucide-react";
import whyRmc from '../assets/whyrmc.jpeg';
import bg from '../assets/bg.jpeg';

export const Home = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const staticProjects = [
      {
        project_id: 1,
        title: "Luxury Villa Construction",
        description: "Premium residential villa",
        image_url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
        category: "Residential",
        client: "Ramesh",
        location: "Hyderabad"
      },
      {
        project_id: 2,
        title: "Commercial Complex",
        description: "Modern commercial building",
        image_url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
        category: "Commercial",
        client: "ABC Group",
        location: "Vizag"
      },
      {
        project_id: 3,
        title: "Interior Design",
        description: "Premium interiors",
        image_url: "https://images.unsplash.com/photo-1497366216548-37526070297c",
        category: "Interior",
        client: "Sneha",
        location: "Bangalore"
      }
    ];

    setProjects(staticProjects);
  }, []);

const services = [
  {
    icon: Truck,
    title: "Ready-Mix Concrete",
    description:
      "Quality ready-mix concrete solutions designed for residential, commercial and industrial construction requirements.",
  },
  {
    icon: Construction,
    title: "Concrete Pumping",
    description:
      "Efficient concrete placement solutions for foundations, slabs, columns and challenging construction locations.",
  },
  {
    icon: Settings,
    title: "Customized Mix Designs",
    description:
      "Concrete mixes tailored to specific project requirements, strength specifications and structural needs.",
  },
  {
    icon: Factory,
    title: "Bulk Concrete Supply",
    description:
      "Concrete supply solutions for large-scale commercial, industrial and infrastructure developments.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "A quality-focused approach to material selection, concrete production, strength and consistency.",
  },
  {
    icon: Clock,
    title: "Transportation & Delivery",
    description:
      "Coordinated concrete transportation and timely delivery to support your construction schedules.",
  },
];

const stats = [
  {
    icon: ShieldCheck,
    value: "Quality",
    label: "Focused Concrete Solutions",
  },
  {
    icon: Truck,
    value: "Reliable",
    label: "Supply & Delivery",
  },
  {
    icon: Factory,
    value: "Precision",
    label: "Concrete Mix Designs",
  },
  {
    icon: Handshake,
    value: "Trust",
    label: "Customer Commitment",
  },
];

  return (
    <div className="relative" data-testid="home-page">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay" data-testid="hero-section">
        {/* Background Image */}
<div
  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: `
      linear-gradient(
        135deg,
        rgba(11, 22, 40, 0.85),
        rgba(11, 22, 40, 0.55),
        rgba(11, 22, 40, 0.85)
      ),
      url(${bg})
    `,
  }}
/>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 lg:px-20 text-center">
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="max-w-6xl mx-auto"
  >
    {/* Brand Badge */}
    <div className="inline-flex items-center gap-3 mb-8 px-5 py-2.5 rounded-full border border-orange-500/40 bg-orange-500/10 backdrop-blur-md">
      <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />

      <span className="text-xs sm:text-sm font-technical uppercase tracking-[0.2em] text-orange-400">
        Your Trusted Concrete Partner
      </span>
    </div>

    {/* Main Heading */}
  <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.15] text-white mb-5">
  Building Strength.
  <br />
  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
    Delivering Excellence.
  </span>
</h1>

    {/* Decorative Line */}
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: 100 }}
      transition={{ duration: 1, delay: 0.4 }}
      className="h-1 bg-orange-500 mx-auto mb-8 rounded-full"
    />

    {/* Subtitle */}
    <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading font-semibold text-white mb-4">
      Strong Foundations. Stronger Future.
    </h2>

    {/* Description */}
    <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto mb-6 leading-relaxed">
      Delivering quality ready-mix concrete solutions with strength,
      precision and reliability. From residential developments to
      large-scale infrastructure, we help turn your vision into
      lasting structures.
    </p>

    {/* Brand Statement */}
    <p className="text-lg sm:text-xl font-heading font-semibold text-white mb-10">
      Build with Confidence.{" "}
      <span className="text-orange-400">
        Build with VISAKHA RMC.
      </span>
    </p>

    {/* CTA Buttons */}
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

      <Link to="/contact" className="w-full sm:w-auto">
        <motion.div
          whileHover={{ scale: 1.04, y: -3 }}
          whileTap={{ scale: 0.97 }}
          className="group w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-9 py-4 rounded-lg font-heading font-bold text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-orange-500/20"
          data-testid="cta-get-quote-button"
        >
          Get a Free Quote

          <ArrowRight
            size={20}
            className="group-hover:translate-x-1 transition-transform"
          />
        </motion.div>
      </Link>

      <Link to="/projects" className="w-full sm:w-auto">
        <motion.div
          whileHover={{ scale: 1.04, y: -3 }}
          whileTap={{ scale: 0.97 }}
          className="w-full sm:w-auto border border-white/30 bg-white/5 backdrop-blur-md text-white px-9 py-4 rounded-lg font-heading font-bold text-sm uppercase tracking-wider hover:bg-white/10 hover:border-orange-500 transition-all duration-300 flex items-center justify-center"
          data-testid="cta-view-projects-button"
        >
          Explore Our Projects
        </motion.div>
      </Link>

    </div>

    {/* Trust Indicators */}
    <div className="mt-12 flex flex-wrap justify-center items-center gap-5 sm:gap-8 text-sm text-gray-300">

      {[
        "Quality Concrete",
        "Reliable Delivery",
        "Customer Satisfaction",
      ].map((item) => (
        <div key={item} className="flex items-center gap-2">
          <CheckCircle2 size={18} className="text-orange-400" />
          <span>{item}</span>
        </div>
      ))}

    </div>
  </motion.div>
</div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-primary/50 flex items-start justify-center p-2">
            <motion.div
              className="w-1 h-2 bg-primary"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
     {/* Stats Section */}
<section
  className="relative bg-[#142B59] py-10 lg:py-14 overflow-hidden"
  data-testid="stats-section"
>
  {/* Decorative Background */}
  <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full border-[45px] border-white/5 pointer-events-none" />

  <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full border-[45px] border-white/5 pointer-events-none" />

  {/* Orange Top Border */}
  <div className="absolute top-0 left-0 right-0 h-1 bg-orange-500" />

  <div className="relative container mx-auto px-6 lg:px-20">

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-4 lg:gap-0">

      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <motion.div
            key={stat.value}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            className={`group flex flex-col items-center text-center px-3 lg:px-6 ${
              index !== 0
                ? "lg:border-l lg:border-white/15"
                : ""
            }`}
          >
            {/* Icon */}
            <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4 group-hover:bg-orange-500 transition-all duration-300">

              <Icon className="w-7 h-7 lg:w-8 lg:h-8 text-orange-400 group-hover:text-white transition-colors duration-300" />

            </div>

            {/* Value */}
            <div className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-white mb-2">

              {stat.value}

            </div>

            {/* Decorative Line */}
            <div className="w-8 h-[3px] bg-orange-500 rounded-full mb-3 group-hover:w-14 transition-all duration-300" />

            {/* Label */}
            <div className="font-technical text-[10px] sm:text-xs uppercase tracking-wider text-gray-300 leading-relaxed">

              {stat.label}

            </div>

          </motion.div>
        );
      })}

    </div>
  </div>
</section>

      {/* Services Section */}
<section
  className="py-16 lg:py-24 bg-[#F8FAFC]"
  data-testid="services-section"
>
  <div className="container mx-auto px-6 lg:px-20">

    {/* Section Header */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      {/* Section Label */}
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="w-8 h-1 bg-orange-500" />

        <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
          What We Offer
        </span>

        <div className="w-8 h-1 bg-orange-500" />
      </div>

      {/* Heading */}
      <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#142B59] mb-4">
        Our <span className="text-orange-500">Services</span>
      </h2>

      <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
        Reliable concrete solutions designed to meet the
        diverse needs of modern construction. Building stronger
        foundations, one project at a time.
      </p>
    </motion.div>

    {/* Service Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service, index) => {
        const Icon = service.icon;

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: index * 0.08,
            }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden bg-white border border-gray-200 rounded-xl p-7 lg:p-8 hover:border-orange-400 hover:shadow-xl transition-all duration-300"
            data-testid={`service-card-${index}`}
          >
            {/* Animated Top Border */}
            <div className="absolute top-0 left-0 w-0 h-1 bg-orange-500 group-hover:w-full transition-all duration-500" />

            {/* Service Number */}
            <span className="absolute top-5 right-6 font-heading font-black text-5xl text-gray-100 group-hover:text-orange-100 transition-colors">
              {String(index + 1).padStart(2, "0")}
            </span>

            {/* Icon */}
            <div className="relative w-16 h-16 rounded-xl bg-orange-50 flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-all duration-300">
              <Icon className="w-8 h-8 text-orange-500 group-hover:text-white transition-colors duration-300" />
            </div>

            {/* Service Title */}
            <h3 className="relative font-heading font-bold text-xl text-[#142B59] mb-3">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
              {service.description}
            </p>

            {/* Learn More */}
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-heading font-bold text-sm"
            >
              Learn More

              <ArrowRight
                size={17}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>
        );
      })}
    </div>

    {/* Bottom CTA */}
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mt-12"
    >
      <Link
        to="/services"
        className="group inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-heading font-bold text-sm uppercase tracking-wide shadow-lg shadow-orange-500/20 transition-all duration-300"
        data-testid="view-all-services-button"
      >
        Explore All Services

        <ArrowRight
          size={20}
          className="group-hover:translate-x-1 transition-transform"
        />
      </Link>
    </motion.div>

  </div>
</section>

      {/* Featured Projects */}
    {projects.length > 0 && (
  <section
    className="py-16 lg:py-24 bg-white"
    data-testid="featured-projects-section"
  >
    <div className="container mx-auto px-6 lg:px-20">

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-8 h-1 bg-orange-500" />

          <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
            Our Portfolio
          </span>

          <div className="w-8 h-1 bg-orange-500" />
        </div>

        <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#142B59] mb-4">
          Featured <span className="text-orange-500">Projects</span>
        </h2>

        <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Building strong foundations and creating lasting value.
          Explore the construction projects supported by our
          ready-mix concrete solutions.
        </p>
      </motion.div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.project_id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            whileHover={{ y: -6 }}
            className="group flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-orange-400 hover:shadow-xl transition-all duration-300"
            data-testid={`project-card-${index}`}
          >
            {/* Project Image */}
            <div className="relative h-60 overflow-hidden">
              <img
                src={project.image_url}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#142B59]/70 via-transparent to-transparent" />

              {/* Category Badge */}
              <div className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-2 rounded-md shadow-md">
                <span className="font-technical text-xs font-bold uppercase tracking-wider">
                  {project.category}
                </span>
              </div>

              {/* Project Number */}
              <div className="absolute bottom-4 right-4 text-white/80 font-heading font-black text-4xl">
                {String(index + 1).padStart(2, "0")}
              </div>
            </div>

            {/* Project Details */}
            <div className="p-6 flex flex-col flex-1">

              <h3 className="font-heading font-bold text-xl text-[#142B59] mb-3 group-hover:text-orange-500 transition-colors duration-300">
                {project.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-5 line-clamp-3">
                {project.description}
              </p>

              {/* Project Information */}
              <div className="border-t border-gray-100 pt-4 space-y-3 mt-auto">

                {project.client && (
                  <div className="flex items-center gap-3">
                    <Building2
                      size={17}
                      className="text-orange-500 flex-shrink-0"
                    />

                    <span className="text-sm text-gray-600">
                      <span className="font-semibold text-[#142B59]">
                        Client:
                      </span>{" "}
                      {project.client}
                    </span>
                  </div>
                )}

                {project.location && (
                  <div className="flex items-center gap-3">
                    <MapPin
                      size={17}
                      className="text-orange-500 flex-shrink-0"
                    />

                    <span className="text-sm text-gray-600">
                      {project.location}
                    </span>
                  </div>
                )}
              </div>

              {/* Project Link */}
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 mt-5 text-orange-500 hover:text-orange-600 font-heading font-bold text-sm"
              >
                Explore Project

                <ArrowRight
                  size={17}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>

            </div>

            {/* Animated Bottom Border */}
            <div className="h-1 w-0 bg-orange-500 group-hover:w-full transition-all duration-500" />
          </motion.div>
        ))}
      </div>

      {/* View All Projects Button */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <Link
          to="/projects"
          className="group inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-heading font-bold text-sm uppercase tracking-wide shadow-lg shadow-orange-500/20 transition-all duration-300"
          data-testid="view-all-projects-button"
        >
          View All Projects

          <ArrowRight
            size={20}
            className="group-hover:translate-x-1 transition-transform"
          />
        </Link>
      </motion.div>

    </div>
  </section>
)}

      {/* Why Choose Us */}
<section
  className="py-16 lg:py-24 bg-[#F8FAFC] overflow-hidden"
  data-testid="why-choose-section"
>
  <div className="container mx-auto px-6 lg:px-20">

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-1 bg-orange-500" />

          <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
            The VISAKHA Advantage
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-tight text-[#142B59] mb-5">
          Why Choose
          <br />
          <span className="text-orange-500">
            VISAKHA RMC?
          </span>
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-base leading-relaxed mb-8">
          More than just concrete, we deliver confidence.
          VISAKHA RMC is committed to providing dependable
          ready-mix concrete solutions that combine strength,
          quality and precision to support every stage of
          your construction journey.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: ShieldCheck,
              title: "Quality Assurance",
              description:
                "Consistent quality, strength and durability.",
            },
            {
              icon: Truck,
              title: "Reliable Delivery",
              description:
                "Efficient supply to keep your projects moving.",
            },
            {
              icon: Factory,
              title: "Modern Technology",
              description:
                "Precision-focused concrete production.",
            },
            {
              icon: Settings,
              title: "Customized Solutions",
              description:
                "Concrete mixes suited to your project needs.",
            },
            {
              icon: IndianRupee,
              title: "Competitive Pricing",
              description:
                "Cost-effective solutions for construction.",
            },
            {
              icon: Handshake,
              title: "Customer Commitment",
              description:
                "Dedicated support throughout your project.",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden flex items-start gap-3 p-5 bg-white border border-gray-200 rounded-xl hover:border-orange-400 hover:shadow-lg transition-all duration-300"
              >
                {/* Animated Border */}
                <div className="absolute top-0 left-0 h-1 w-0 bg-orange-500 group-hover:w-full transition-all duration-500" />

                {/* Icon */}
                <div className="w-11 h-11 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-orange-500 group-hover:text-white transition-colors" />
                </div>

                {/* Feature Content */}
                <div>
                  <h3 className="font-heading font-bold text-sm text-[#142B59] mb-1">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-8">
          <Link
            to="/about"
            className="group inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-heading font-bold text-sm uppercase tracking-wide shadow-lg shadow-orange-500/20 transition-all duration-300"
            data-testid="learn-more-button"
          >
            Learn More About Us

            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </motion.div>

      {/* Right Image Section */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative group"
      >
        {/* Decorative Background */}
        <div className="absolute -top-4 -right-4 w-40 h-40 bg-orange-100 rounded-2xl hidden lg:block" />

        {/* Main Image */}
        <div className="relative overflow-hidden rounded-2xl shadow-xl border border-gray-200">

          <img
            src={whyRmc}
            alt="Ready-mix concrete batching plant"
            className="w-full h-[400px] lg:h-[580px] object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#142B59] via-[#142B59]/20 to-transparent" />

          {/* Quality Badge */}
          <div className="absolute top-5 left-5 bg-white rounded-lg px-4 py-3 shadow-lg">
            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
                <ShieldCheck
                  size={23}
                  className="text-orange-500"
                />
              </div>

              <div>
                <div className="font-heading font-bold text-sm text-[#142B59]">
                  Quality First
                </div>

                <div className="text-xs text-gray-500">
                  Our Commitment
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Image Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">

            <div className="w-12 h-1 bg-orange-500 mb-4" />

            <h3 className="font-heading font-black text-2xl lg:text-3xl text-white uppercase leading-tight mb-3">
              Built on Trust.
              <br />

              <span className="text-orange-400">
                Powered by Quality.
              </span>
            </h3>

            <p className="text-gray-200 text-sm leading-relaxed max-w-md">
              Delivering concrete solutions that build stronger
              foundations and support a better tomorrow.
            </p>

            <div className="mt-5 pt-5 border-t border-white/20">
              <span className="font-heading font-bold text-lg text-white">
                VISAKHA <span className="text-orange-400">RMC</span>
              </span>

              <p className="text-xs text-gray-300 uppercase tracking-wider mt-1">
                Building Strength. Delivering Excellence.
              </p>
            </div>

          </div>
        </div>

        {/* Decorative Corner */}
        <div className="absolute -bottom-3 -right-3 w-24 h-24 border-b-4 border-r-4 border-orange-500 rounded-br-2xl hidden lg:block" />

      </motion.div>
    </div>
  </div>
</section>

      {/* CTA Section */}
     <section
  className="py-12 lg:py-16 bg-[#F1F5F9]"
  data-testid="cta-section"
>
  <div className="container mx-auto px-6 lg:px-20">

    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative grid grid-cols-1 lg:grid-cols-5 bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm"
    >

      {/* Left Orange Accent */}
      <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-orange-500 z-10" />

      {/* Left Content */}
      <div className="lg:col-span-3 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">

        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-1 bg-orange-500" />

          <span className="font-technical text-xs font-bold uppercase tracking-[0.15em] text-orange-500">
            Your Trusted Concrete Partner
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-[40px] leading-tight tracking-tight text-[#142B59] mb-5">
          Great Projects Begin With{" "}
          <span className="text-orange-500">
            Strong Foundations.
          </span>
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-base leading-relaxed max-w-xl mb-6">
          Planning your next construction project?
          Connect with our team to discuss your concrete
          requirements, pricing and delivery schedules.
        </p>

        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">

          {[
            "Quality Concrete",
            "Reliable Delivery",
            "Competitive Pricing",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2"
            >
              <CheckCircle
                size={17}
                className="text-orange-500 flex-shrink-0"
              />

              <span className="text-sm font-medium text-gray-600">
                {item}
              </span>
            </div>
          ))}

        </div>
      </div>

      {/* Right Quotation Panel */}
      <div className="relative lg:col-span-2 bg-[#142B59] p-8 sm:p-10 lg:p-12 overflow-hidden flex flex-col justify-center">

        {/* Decorative Pattern */}
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full border-[30px] border-white/5" />

        <div className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full border-[30px] border-white/5" />

        <div className="relative z-10">

          {/* Icon */}
          <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-5">
            <ClipboardList
              size={28}
              className="text-orange-400"
            />
          </div>

          {/* Panel Heading */}
          <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-3">
            Let's Talk Concrete.
          </h3>

          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            Get a customized quotation based on your
            project requirements.
          </p>

          {/* CTA Button */}
          <Link
            to="/contact"
            className="group flex items-center justify-between gap-4 w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-lg font-heading font-bold text-sm transition-all duration-300 shadow-lg shadow-black/10"
            data-testid="cta-contact-button"
          >
            <span>Request a Quote</span>

            <ArrowUpRight
              size={22}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
            />
          </Link>

          {/* Brand Footer */}
          <div className="mt-6 pt-5 border-t border-white/15">
            <p className="text-xs text-gray-300">
              <span className="font-bold text-white">
                VISAKHA RMC
              </span>
              {" — "}Building with confidence.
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


