"use client";

import { motion } from "framer-motion";
import { Building, Heart, Users, Shield } from "lucide-react";

export default function Enterprise() {
  const useCases = [
    {
      icon: Building,
      title: "NHS Integration",
      description: "Bi-directional referrals via FHIR standard for seamless patient care coordination",
      features: ["FHIR-compliant API", "Secure data exchange", "Clinical governance"],
      color: "primary",
    },
    {
      icon: Users,
      title: "Corporate Wellness",
      description: "Employee benefit programs with comprehensive wellness tracking and outcomes",
      features: ["Bulk licensing", "Usage analytics", "Custom reporting"],
      color: "accent",
    },
    {
      icon: Heart,
      title: "Multi-site Clinics",
      description: "Chain management tools for coordinating care across multiple locations",
      features: ["Centralized admin", "Multi-practitioner", "Resource sharing"],
      color: "navy",
    },
    {
      icon: Shield,
      title: "Insurance Partners",
      description: "Claims integration with evidence-based outcomes tracking for reimbursement",
      features: ["Claims automation", "Outcome validation", "Compliance tools"],
      color: "primary",
    },
  ];

  return (
    <section className="section bg-white">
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
              🏢 Enterprise Solutions
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Built for Scale:{" "}
            <span className="gradient-text">From Solo Practitioners to NHS Trusts</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Enterprise-grade infrastructure designed for healthcare organizations,
            corporate wellness programs, and insurance partners.
          </p>
        </motion.div>

        {/* Use Case Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="card group"
              >
                <div className="flex items-start gap-6">
                  <div
                    className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      useCase.color === "primary"
                        ? "bg-primary/10 group-hover:bg-primary"
                        : useCase.color === "accent"
                        ? "bg-accent/10 group-hover:bg-accent"
                        : "bg-navy/10 group-hover:bg-navy"
                    } transition-colors duration-300`}
                  >
                    <Icon
                      className={`w-8 h-8 ${
                        useCase.color === "primary"
                          ? "text-primary group-hover:text-white"
                          : useCase.color === "accent"
                          ? "text-accent group-hover:text-white"
                          : "text-navy group-hover:text-white"
                      } transition-colors duration-300`}
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-navy mb-2">
                      {useCase.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {useCase.description}
                    </p>

                    <ul className="space-y-2">
                      {useCase.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full ${
                              useCase.color === "primary"
                                ? "bg-primary"
                                : useCase.color === "accent"
                                ? "bg-accent"
                                : "bg-navy"
                            }`}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Enterprise Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-gradient-to-br from-navy/5 to-primary/5 rounded-2xl p-8 mb-12"
        >
          <h3 className="text-2xl font-bold text-center text-navy mb-8">
            Enterprise-Grade Features
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "99.9% Uptime SLA",
              "SOC 2 Compliance",
              "Dedicated Support",
              "Custom Integrations",
              "Advanced Security",
              "Data Residency Options",
              "White-label Available",
              "Training & Onboarding",
            ].map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.05, duration: 0.5 }}
                className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm"
              >
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span className="text-navy font-semibold text-sm">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center"
        >
          <button className="btn btn-primary text-lg px-8 py-4">
            Schedule Enterprise Demo
          </button>
          <p className="mt-4 text-gray-600">
            Talk to our team about custom solutions for your organization
          </p>
        </motion.div>
      </div>
    </section>
  );
}
