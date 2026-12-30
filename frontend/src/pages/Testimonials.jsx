import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Star,
  Quote,
  Building2,
  ShieldCheck,
  Truck,
  Handshake,
  MessageSquare,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  FileCheck,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  UserRound,
} from "lucide-react";

import whyRmc from "../assets/whyrmc.jpeg";

/* ========================================
   CUSTOMER TESTIMONIALS
======================================== */

// Add genuine customer testimonials here.

const testimonials = [];

/* ========================================
   COMPANY COMMITMENTS
======================================== */

const commitments = [
  {
    icon: ShieldCheck,
    title: "Quality First",
    description:
      "Focused on concrete strength, durability and consistency to support your construction requirements.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description:
      "Coordinated concrete supply and delivery planning to support your project schedules.",
  },
  {
    icon: Handshake,
    title: "Transparent Business",
    description:
      "Building lasting relationships through clear communication, integrity and professional service.",
  },
  {
    icon: MessageSquare,
    title: "Customer Commitment",
    description:
      "Understanding customer requirements and providing support throughout the concrete supply process.",
  },
];

export const Testimonials = () => {
  const fadeUp = {
    initial: { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  const whatsappMessage = encodeURIComponent(
    "Hello VISAKHA RMC, I would like to share my feedback regarding your ready-mix concrete services.\n\nName:\nProject Location:\nRating (1-5):\nFeedback:"
  );

  const whatsappUrl = `https://wa.me/919298755370?text=${whatsappMessage}`;

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        size={18}
        aria-hidden="true"
        className={
          index < rating
            ? "fill-orange-500 text-orange-500"
            : "fill-gray-100 text-gray-300"
        }
      />
    ));
  };

  return (
    <div
      className="relative bg-white overflow-hidden"
      data-testid="testimonials-page"
    >
      {/* ========================================
          HERO SECTION
      ======================================== */}

      <section
        className="relative py-16 lg:py-24 bg-[#142B59] overflow-hidden"
        data-testid="testimonials-hero-section"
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
                Testimonials
              </span>
            </div>

            {/* Section Label */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-1 bg-orange-500" />

              <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                Building Relationships. Building Trust.
              </span>
            </div>

            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight mb-5">
              Customer
              <br />

              <span className="text-orange-500">
                Experiences
              </span>
            </h1>

            <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
              Every project is an opportunity to build
              trust. At VISAKHA RMC, we value customer
              feedback and believe that strong
              relationships are the foundation of
              lasting success.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-7 py-4 rounded-lg font-heading font-bold text-sm uppercase tracking-wide transition-all duration-300"
            >
              <MessageCircle size={20} />

              Share Your Feedback

              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500" />
      </section>

      {/* ========================================
          COMPANY TRUST STRIP
      ======================================== */}

      <section
        className="bg-[#F8FAFC] border-b border-gray-200"
        data-testid="testimonials-stats-section"
      >
        <div className="container mx-auto px-6 lg:px-20 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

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
              <MapPin
                size={28}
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
          CUSTOMER TESTIMONIALS
      ======================================== */}

      <section
        className="py-16 lg:py-24 bg-white"
        data-testid="testimonials-grid-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-1 bg-orange-500" />

              <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                Customer Feedback
              </span>

              <div className="w-8 h-1 bg-orange-500" />
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#142B59] mb-4">
              What Our Customers{" "}

              <span className="text-orange-500">
                Say
              </span>
            </h2>

            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Your experience matters to us. Customer
              feedback helps us improve our services
              and build stronger business relationships.
            </p>
          </motion.div>

          {testimonials.length > 0 ? (

            /* Testimonial Cards */

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {testimonials.map((testimonial, index) => (
                <motion.article
                  key={testimonial.testimonial_id}
                  {...fadeUp}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -5 }}
                  className="group relative flex flex-col overflow-hidden bg-white border border-gray-200 rounded-2xl p-7 hover:border-orange-300 hover:shadow-xl transition-all duration-300"
                  data-testid={`testimonial-card-${index}`}
                >
                  {/* Animated Border */}
                  <div className="absolute top-0 left-0 w-0 h-1 bg-orange-500 group-hover:w-full transition-all duration-500" />

                  {/* Quote Icon */}
                  <Quote className="absolute top-6 right-6 w-16 h-16 text-orange-100 group-hover:text-orange-200 transition-colors" />

                  {/* Rating */}
                  <div
                    className="relative flex items-center gap-1 mb-6"
                    aria-label={`${testimonial.rating} out of 5 stars`}
                  >
                    {renderStars(testimonial.rating)}
                  </div>

                  {/* Customer Message */}
                  <blockquote className="relative text-gray-600 text-sm leading-relaxed mb-7">
                    "{testimonial.message}"
                  </blockquote>

                  {/* Client Information */}
                  <div className="mt-auto pt-6 border-t border-gray-100">

                    <div className="flex items-center gap-4">

                      <div className="w-12 h-12 rounded-full bg-[#142B59] flex items-center justify-center flex-shrink-0">

                        <span className="text-white font-heading font-bold text-lg">
                          {testimonial.client_name
                            .charAt(0)
                            .toUpperCase()}
                        </span>

                      </div>

                      <div>
                        <h3 className="font-heading font-bold text-base text-[#142B59]">
                          {testimonial.client_name}
                        </h3>

                        {testimonial.company && (
                          <p className="text-xs text-gray-500 mt-1">
                            {testimonial.company}
                          </p>
                        )}
                      </div>

                    </div>

                    {testimonial.project && (
                      <div className="flex items-center gap-2 bg-orange-50 rounded-lg px-3 py-3 mt-5">

                        <Building2
                          size={16}
                          className="text-orange-500"
                        />

                        <p className="text-xs font-semibold text-[#142B59]">
                          {testimonial.project}
                        </p>

                      </div>
                    )}

                    {testimonial.location && (
                      <div className="flex items-center gap-2 mt-3">

                        <MapPin
                          size={15}
                          className="text-orange-500"
                        />

                        <p className="text-xs text-gray-500">
                          {testimonial.location}
                        </p>

                      </div>
                    )}

                  </div>
                </motion.article>
              ))}

            </div>

          ) : (

            /* Empty State */

            <motion.div
              {...fadeUp}
              className="relative overflow-hidden max-w-4xl mx-auto bg-[#F8FAFC] border border-gray-200 rounded-2xl px-6 py-12 lg:px-12 lg:py-16 text-center"
            >
              <Quote className="absolute -top-8 -right-8 w-48 h-48 text-orange-100/60" />

              <div className="relative z-10">

                <div className="w-20 h-20 rounded-2xl bg-orange-100 flex items-center justify-center mx-auto mb-6">

                  <MessageSquare
                    size={36}
                    className="text-orange-500"
                  />

                </div>

                <p className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500 mb-3">
                  Your Voice Matters
                </p>

                <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#142B59] mb-4">
                  Every Great Relationship
                  <br />

                  <span className="text-orange-500">
                    Begins With Trust.
                  </span>
                </h3>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-7">
                  Customer experiences will be featured
                  here as feedback becomes available.
                  If you have worked with VISAKHA RMC,
                  we would love to hear about your
                  experience.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 bg-[#142B59] hover:bg-orange-500 text-white px-6 py-4 rounded-lg font-heading font-bold text-sm transition-all duration-300"
                >
                  <MessageCircle size={20} />

                  Write a Review

                  <ArrowUpRight
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </a>

              </div>
            </motion.div>
          )}

        </div>
      </section>

      {/* ========================================
          CUSTOMER EXPERIENCE SECTION
      ======================================== */}

      <section className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="container mx-auto px-6 lg:px-20">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Left Image */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative h-[350px] lg:h-[430px] rounded-2xl overflow-hidden"
            >
              <img
                src={whyRmc}
                alt="Ready-mix concrete operations"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#142B59]/95 via-[#142B59]/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 lg:p-9">

                <div className="w-12 h-1 bg-orange-500 mb-4" />

                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white leading-tight mb-3">
                  Strong Concrete.
                  <br />

                  <span className="text-orange-400">
                    Stronger Relationships.
                  </span>
                </h3>

                <p className="text-gray-200 text-sm">
                  Building Strength. Delivering Excellence.
                </p>

              </div>
            </motion.div>

            {/* Right Content */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4">

                <div className="w-8 h-1 bg-orange-500" />

                <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                  Beyond Concrete
                </span>

              </div>

              <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-[#142B59] leading-tight mb-5">
                Your Success Is
                <br />

                <span className="text-orange-500">
                  Our Commitment.
                </span>
              </h2>

              <p className="text-gray-600 leading-relaxed mb-7">
                At VISAKHA RMC, our goal goes beyond
                supplying ready-mix concrete. We aim to
                understand every customer's construction
                requirements and support their projects
                through quality-focused solutions,
                reliable communication and professional
                service.
              </p>

              <div className="space-y-5">

                {[
                  {
                    icon: ShieldCheck,
                    title: "Quality-Focused Solutions",
                    description:
                      "Supporting strength and durability requirements.",
                  },
                  {
                    icon: Handshake,
                    title: "Long-Term Relationships",
                    description:
                      "Building trust through professional service.",
                  },
                  {
                    icon: MessageSquare,
                    title: "Open Communication",
                    description:
                      "Understanding customer needs and feedback.",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4"
                    >
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">

                        <Icon
                          size={24}
                          className="text-orange-500"
                        />

                      </div>

                      <div>
                        <h3 className="font-heading font-bold text-base text-[#142B59] mb-1">
                          {item.title}
                        </h3>

                        <p className="text-gray-600 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}

              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* ========================================
          TRUST INDICATORS
      ======================================== */}

      <section
        className="py-16 lg:py-24 bg-white"
        data-testid="trust-indicators-section"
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
              Built on{" "}

              <span className="text-orange-500">
                Trust
              </span>
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles behind our commitment to
              customers and the construction industry.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {commitments.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  {...fadeUp}
                  transition={{
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -5 }}
                  className="group relative overflow-hidden bg-white border border-gray-200 rounded-xl p-7 text-center hover:border-orange-400 hover:shadow-lg transition-all duration-300"
                >
                  <div className="absolute top-0 left-0 w-0 h-1 bg-orange-500 group-hover:w-full transition-all duration-500" />

                  <div className="w-16 h-16 rounded-xl bg-orange-50 flex items-center justify-center mx-auto mb-5 group-hover:bg-orange-500 transition-colors">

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
          SHARE FEEDBACK SECTION
      ======================================== */}

      <section className="py-12 lg:py-16 bg-[#F8FAFC]">
        <div className="container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="relative overflow-hidden bg-[#142B59] rounded-2xl p-8 lg:p-12"
          >
            {/* Decorative Pattern */}
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full border-[45px] border-white/5" />

            <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">

              <div className="lg:col-span-2">

                <div className="flex items-center gap-3 mb-4">

                  <div className="w-8 h-1 bg-orange-500" />

                  <span className="font-technical text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                    We Value Your Opinion
                  </span>

                </div>

                <h2 className="font-heading font-black text-3xl sm:text-4xl text-white leading-tight mb-4">
                  Have You Worked With{" "}

                  <span className="text-orange-500">
                    VISAKHA RMC?
                  </span>
                </h2>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl">
                  Tell us about your experience.
                  Your feedback helps us understand
                  what we do well and where we can
                  improve.
                </p>

              </div>

              <div className="flex flex-col gap-3">

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-lg font-heading font-bold text-sm transition-all duration-300"
                >
                  <MessageCircle size={21} />

                  Review on WhatsApp

                  <ArrowUpRight
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </a>

                <a
                  href="mailto:sattiraju@visakharmc.com?subject=Customer%20Feedback%20-%20VISAKHA%20RMC"
                  className="flex items-center justify-center gap-3 border border-white/20 hover:bg-white/10 text-white px-6 py-4 rounded-lg font-heading font-bold text-sm transition-all duration-300"
                >
                  <Mail size={20} />

                  Send Feedback by Email
                </a>

              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ========================================
          CONTACT CTA SECTION
      ======================================== */}

      <section
        className="py-12 lg:py-16 bg-white"
        data-testid="testimonials-cta-section"
      >
        <div className="container mx-auto px-6 lg:px-20">

          <motion.div
            {...fadeUp}
            className="relative grid grid-cols-1 lg:grid-cols-5 bg-[#F8FAFC] border border-gray-200 rounded-2xl overflow-hidden"
          >
            <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-orange-500 z-10" />

            {/* Left Content */}
            <div className="lg:col-span-3 p-8 lg:p-10 flex flex-col justify-center">

              <p className="font-technical text-xs font-bold uppercase tracking-[0.15em] text-orange-500 mb-4">
                Your Vision. Our Concrete.
              </p>

              <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#142B59] leading-tight mb-4">
                Let's Build Your
                <br />

                <span className="text-orange-500">
                  Next Success Story.
                </span>
              </h2>

              <p className="text-gray-600 leading-relaxed max-w-xl mb-6">
                Planning a residential, commercial or
                industrial construction project?
                Connect with VISAKHA RMC to discuss
                your ready-mix concrete requirements.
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
                  We're here to discuss your concrete
                  requirements.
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
                  data-testid="testimonials-contact-button"
                >
                  Request a Quote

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