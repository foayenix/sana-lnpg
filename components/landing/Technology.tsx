"use client";

import { motion } from "framer-motion";
import { Brain, Shield, FileText, MessageSquare, BarChart } from "lucide-react";

export default function Technology() {
  const technologies = [
    {
      title: "SCVM",
      subtitle: "Credential Verification",
      description: "99% accurate automated credential verification using machine learning and official registries",
      icon: Shield,
      color: "primary",
    },
    {
      title: "SIRM",
      subtitle: "AI Journal",
      description: "GPT-4 powered evidence-based feedback with 5 unique personas for personalized insights",
      icon: MessageSquare,
      color: "accent",
    },
    {
      title: "SISM",
      subtitle: "Intake Scoring",
      description: "Converts intake surveys into standardized health scores for consistent tracking",
      icon: FileText,
      color: "navy",
    },
    {
      title: "Session AI",
      subtitle: "Auto-Summarization",
      description: "Transforms practitioner notes into structured, searchable data automatically",
      icon: Brain,
      color: "primary",
    },
    {
      title: "Outcome Measurement",
      subtitle: "Validated PROMs",
      description: "WHO-5, DASS-21, VAS and other clinical-grade outcome measures integrated",
      icon: BarChart,
      color: "accent",
    },
  ];

  return (
    <section className="section bg-gradient-to-b from-sage/10 to-white">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-navy/10 rounded-full mb-4">
            <span className="text-navy font-semibold text-sm">
              🤖 Powered by AI
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            AI That{" "}
            <span className="gradient-text">Legitimizes</span>
            <br />
            Holistic Medicine
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our proprietary AI infrastructure transforms subjective practices
            into evidence-based, measurable healthcare.
          </p>
        </motion.div>

        {/* Technology Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={tech.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="card group relative overflow-hidden"
              >
                {/* Background Gradient on Hover */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                    tech.color === "primary"
                      ? "bg-primary"
                      : tech.color === "accent"
                      ? "bg-accent"
                      : "bg-navy"
                  }`}
                />

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`relative w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${
                    tech.color === "primary"
                      ? "bg-primary/10"
                      : tech.color === "accent"
                      ? "bg-accent/10"
                      : "bg-navy/10"
                  }`}
                >
                  <Icon
                    className={`w-8 h-8 ${
                      tech.color === "primary"
                        ? "text-primary"
                        : tech.color === "accent"
                        ? "text-accent"
                        : "text-navy"
                    }`}
                  />
                </motion.div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-2xl font-bold text-navy mb-1">
                    {tech.title}
                  </h3>
                  <p
                    className={`text-sm font-semibold mb-3 ${
                      tech.color === "primary"
                        ? "text-primary"
                        : tech.color === "accent"
                        ? "text-accent"
                        : "text-navy"
                    }`}
                  >
                    {tech.subtitle}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {tech.description}
                  </p>
                </div>

                {/* Decorative Element */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.4, duration: 0.8 }}
                  className={`mt-6 h-1 rounded-full ${
                    tech.color === "primary"
                      ? "bg-primary"
                      : tech.color === "accent"
                      ? "bg-accent"
                      : "bg-navy"
                  }`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="bg-gradient-to-r from-primary via-accent to-navy rounded-2xl p-8 text-white"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <motion.p
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, type: "spring", duration: 0.8 }}
                className="text-4xl md:text-5xl font-bold mb-2"
              >
                10,000+
              </motion.p>
              <p className="text-white/90">Sessions Processed Monthly</p>
            </div>
            <div>
              <motion.p
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, type: "spring", duration: 0.8 }}
                className="text-4xl md:text-5xl font-bold mb-2"
              >
                2M+
              </motion.p>
              <p className="text-white/90">Data Points Analyzed</p>
            </div>
            <div>
              <motion.p
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, type: "spring", duration: 0.8 }}
                className="text-4xl md:text-5xl font-bold mb-2"
              >
                40%
              </motion.p>
              <p className="text-white/90">Month-over-Month Growth</p>
            </div>
          </div>
        </motion.div>

        {/* Technical Credibility Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            { label: "GDPR Compliant", icon: Shield },
            { label: "ISO 27001 Ready", icon: Shield },
            { label: "FHIR Integration", icon: FileText },
          ].map((badge, index) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                className="flex items-center justify-center gap-3 p-4 bg-white rounded-xl shadow-md border border-sage/30"
              >
                <Icon className="w-6 h-6 text-primary" />
                <span className="font-semibold text-navy">{badge.label}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
