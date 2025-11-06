"use client";

import { motion } from "framer-motion";
import { CheckCircle, Clock, Rocket, TrendingUp } from "lucide-react";

export default function Roadmap() {
  const milestones = [
    {
      year: "2024",
      status: "completed",
      icon: CheckCircle,
      items: [
        "MVP launched",
        "100 practitioners onboarded",
        "Core platform features",
        "Initial market validation",
      ],
      color: "primary",
    },
    {
      year: "2025",
      status: "current",
      icon: Clock,
      items: [
        "SANA Evidence launched",
        "First research partnerships",
        "500 practitioners milestone",
        "Mobile app beta",
      ],
      color: "accent",
      badge: "Current",
    },
    {
      year: "2026",
      status: "planned",
      icon: Rocket,
      items: [
        "Enterprise platform",
        "NHS pilot program",
        "Wearable integrations",
        "2,000 practitioners",
      ],
      color: "navy",
    },
    {
      year: "2027+",
      status: "future",
      icon: TrendingUp,
      items: [
        "International expansion (EU, US, Canada)",
        "10,000+ practitioners",
        "£5M+ ARR target",
        "Public health partnerships",
      ],
      color: "primary",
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
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-primary font-semibold text-sm">
              🚀 Our Journey
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            We&apos;re Just{" "}
            <span className="gradient-text">Getting Started</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From MVP to market leader—here&apos;s our roadmap for transforming
            complementary healthcare.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-navy" />

          <div className="grid md:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              return (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="relative"
                >
                  {/* Badge */}
                  {milestone.badge && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent rounded-full text-white text-xs font-semibold shadow-lg z-10">
                      {milestone.badge}
                    </div>
                  )}

                  {/* Card */}
                  <div className="card relative">
                    {/* Icon Circle */}
                    <div className="flex justify-center mb-6">
                      <div
                        className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center shadow-xl ${
                          milestone.color === "primary"
                            ? "bg-primary"
                            : milestone.color === "accent"
                            ? "bg-accent"
                            : "bg-navy"
                        }`}
                      >
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                    </div>

                    {/* Year */}
                    <h3
                      className={`text-3xl font-bold text-center mb-4 ${
                        milestone.color === "primary"
                          ? "text-primary"
                          : milestone.color === "accent"
                          ? "text-accent"
                          : "text-navy"
                      }`}
                    >
                      {milestone.year}
                    </h3>

                    {/* Items */}
                    <ul className="space-y-3">
                      {milestone.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                              milestone.color === "primary"
                                ? "bg-primary"
                                : milestone.color === "accent"
                                ? "bg-accent"
                                : "bg-navy"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Status Indicator */}
                    <div className="mt-6 pt-4 border-t border-gray-200 text-center">
                      <span
                        className={`text-xs font-semibold uppercase ${
                          milestone.status === "completed"
                            ? "text-green-600"
                            : milestone.status === "current"
                            ? "text-accent"
                            : "text-gray-500"
                        }`}
                      >
                        {milestone.status === "completed"
                          ? "✓ Completed"
                          : milestone.status === "current"
                          ? "● In Progress"
                          : "○ Planned"}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Current Traction Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-primary via-accent to-navy rounded-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Current Traction
          </h3>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Annual Recurring Revenue", value: "£60K" },
              { label: "Month-over-Month Growth", value: "35%" },
              { label: "Practitioner Retention", value: "98%" },
              { label: "Active Users", value: "500+" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
              >
                <p className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </p>
                <p className="text-white/80 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
