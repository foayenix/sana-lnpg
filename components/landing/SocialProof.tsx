"use client";

import { motion } from "framer-motion";
import { Star, Quote, Award, TrendingUp, Heart } from "lucide-react";

export default function SocialProof() {
  const testimonials = [
    {
      name: "Dr. Sarah Chen",
      role: "Herbalist & Acupuncturist",
      image: "SC",
      quote: "SANA gave me back 10 hours a week and my clients see their progress in real-time. It's transformed how I practice.",
      rating: 5,
      specialty: "Traditional Chinese Medicine",
      sanaIndex: 92,
    },
    {
      name: "James Mitchell",
      role: "Client",
      image: "JM",
      quote: "Finally, all my wellness data in one place. My acupuncturist can see how treatments affect my sleep and energy.",
      rating: 5,
      specialty: "Wellness Journey: 6 months",
      improvement: "+45%",
    },
    {
      name: "Prof. Emma Thompson",
      role: "Research Partner",
      image: "ET",
      quote: "SANA is generating the evidence we've needed for decades. This is the future of integrative medicine research.",
      rating: 5,
      specialty: "University College London",
      papers: 3,
    },
  ];

  const practitioners = [
    { name: "Dr. Lisa Wang", specialty: "Naturopathy", index: 88, clients: 156 },
    { name: "Mark Davidson", specialty: "Osteopathy", index: 91, clients: 203 },
    { name: "Aisha Patel", specialty: "Ayurveda", index: 85, clients: 142 },
    { name: "Tom Williams", specialty: "Homeopathy", index: 89, clients: 178 },
  ];

  const metrics = [
    { value: "94%", label: "Practitioner Satisfaction" },
    { value: "4.8/5", label: "Client Rating" },
    { value: "89%", label: "See Measurable Improvement" },
  ];

  return (
    <section className="section bg-gradient-to-b from-white to-sage/10">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Practitioners and Clients{" "}
            <span className="gradient-text">Already Love SANA</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of practitioners and clients transforming complementary
            healthcare with evidence-based insights.
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="card relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-600 mb-6 leading-relaxed relative z-10">
                &quot;{testimonial.quote}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                  {testimonial.image}
                </div>
                <div>
                  <p className="font-semibold text-navy">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-xs text-primary font-semibold mt-1">
                    {testimonial.specialty}
                  </p>
                </div>
              </div>

              {/* Stats Badge */}
              {testimonial.sanaIndex && (
                <div className="mt-4 px-3 py-2 bg-primary/10 rounded-lg inline-block">
                  <span className="text-sm font-semibold text-primary">
                    SANA Index: {testimonial.sanaIndex}
                  </span>
                </div>
              )}
              {testimonial.improvement && (
                <div className="mt-4 px-3 py-2 bg-accent/10 rounded-lg inline-block">
                  <span className="text-sm font-semibold text-accent">
                    Improvement: {testimonial.improvement}
                  </span>
                </div>
              )}
              {testimonial.papers && (
                <div className="mt-4 px-3 py-2 bg-navy/10 rounded-lg inline-block">
                  <span className="text-sm font-semibold text-navy">
                    {testimonial.papers} Research Papers
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Practitioner Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-navy">
            Featured Verified Practitioners
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {practitioners.map((practitioner, index) => (
              <motion.div
                key={practitioner.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="card text-center"
              >
                {/* Avatar */}
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {practitioner.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>

                {/* Info */}
                <h4 className="font-bold text-navy mb-1">{practitioner.name}</h4>
                <p className="text-sm text-gray-600 mb-3">
                  {practitioner.specialty}
                </p>

                {/* Stats */}
                <div className="space-y-2 pt-3 border-t border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">SANA Index</span>
                    <span className="font-bold text-primary">
                      {practitioner.index}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Clients</span>
                    <span className="font-bold text-accent">
                      {practitioner.clients}
                    </span>
                  </div>
                </div>

                {/* Badge */}
                <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 bg-primary/10 rounded-full">
                  <Award className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold text-primary">
                    Verified
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              className="text-center p-6 bg-white rounded-xl shadow-lg border border-sage/30"
            >
              <motion.p
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.6 + index * 0.1,
                  type: "spring",
                  duration: 0.8,
                }}
                className="text-4xl md:text-5xl font-bold gradient-text mb-2"
              >
                {metric.value}
              </motion.p>
              <p className="text-gray-600 font-semibold">{metric.label}</p>

              {/* Icon */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                className="mt-4 inline-block"
              >
                {index === 0 && <Heart className="w-6 h-6 text-primary" />}
                {index === 1 && <Star className="w-6 h-6 text-accent" />}
                {index === 2 && <TrendingUp className="w-6 h-6 text-navy" />}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
