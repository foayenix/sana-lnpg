"use client";

import { motion } from "framer-motion";
import { Activity, Brain, Heart, Watch, FileText, TrendingUp } from "lucide-react";

export default function HealthGraph() {
  const dataNodes = [
    { icon: Heart, label: "Practitioner Sessions", color: "primary" },
    { icon: FileText, label: "Self-reports", color: "accent" },
    { icon: Watch, label: "Wearables", color: "navy" },
    { icon: Brain, label: "AI Journal", color: "primary" },
    { icon: Activity, label: "Lifestyle Logs", color: "accent" },
  ];

  const features = [
    {
      title: "Real-time Wellness Score",
      description: "0-100 scale with color gradient tracking your overall health",
      icon: TrendingUp,
    },
    {
      title: "SANA Status",
      description: "5 levels from \"Needs Support\" to \"Radiant\" based on comprehensive data",
      icon: Activity,
    },
    {
      title: "Top 3 Levers",
      description: "Personalized AI recommendations for maximum impact",
      icon: Brain,
    },
    {
      title: "SANA Age",
      description: "Biological vs. chronological age comparison",
      icon: Heart,
    },
  ];

  return (
    <section className="section bg-gradient-to-b from-navy/5 to-white">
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
              🎯 Our Secret Weapon
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            The World&apos;s First{" "}
            <span className="gradient-text">360° Wellness Data Model</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            SANA Health Graph integrates practitioner insights, wearable data,
            self-reports, and AI analysis into a single, comprehensive wellness view.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Column - Interactive Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative bg-white rounded-2xl p-12 shadow-2xl border border-sage/30">
              {/* Center - User Avatar with Score */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring", duration: 1 }}
                className="relative z-10 w-32 h-32 mx-auto mb-8"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full opacity-20 animate-pulse" />
                <div className="relative w-full h-full bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white shadow-xl">
                  <div className="text-center">
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 }}
                      className="text-xs font-semibold mb-1"
                    >
                      SANA Score
                    </motion.p>
                    <motion.p
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8, type: "spring" }}
                      className="text-3xl font-bold"
                    >
                      78
                    </motion.p>
                  </div>
                </div>
              </motion.div>

              {/* Orbiting Data Sources */}
              <div className="relative">
                {dataNodes.map((node, index) => {
                  const Icon = node.icon;
                  const angle = (360 / dataNodes.length) * index;
                  const radius = 140;
                  const x = Math.cos((angle * Math.PI) / 180) * radius;
                  const y = Math.sin((angle * Math.PI) / 180) * radius;

                  return (
                    <motion.div
                      key={node.label}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                      className="absolute"
                      style={{
                        left: "50%",
                        top: "50%",
                        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                      }}
                    >
                      <div className="relative group">
                        {/* Connection Line */}
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                          className="absolute h-0.5 bg-gradient-to-r from-primary/30 to-transparent origin-right"
                          style={{
                            width: `${radius}px`,
                            right: "50%",
                            top: "50%",
                            transform: `rotate(${angle + 180}deg)`,
                          }}
                        />

                        {/* Node */}
                        <motion.div
                          whileHover={{ scale: 1.2 }}
                          className={`w-16 h-16 rounded-xl flex items-center justify-center cursor-pointer ${
                            node.color === "primary"
                              ? "bg-primary"
                              : node.color === "accent"
                              ? "bg-accent"
                              : "bg-navy"
                          } shadow-lg`}
                        >
                          <Icon className="w-8 h-8 text-white" />
                        </motion.div>

                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-navy text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                          {node.label}
                        </div>

                        {/* Pulse Effect */}
                        <motion.div
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.4,
                          }}
                          className={`absolute inset-0 rounded-xl ${
                            node.color === "primary"
                              ? "bg-primary"
                              : node.color === "accent"
                              ? "bg-accent"
                              : "bg-navy"
                          }`}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-primary to-accent rounded-full text-white font-semibold shadow-lg"
              >
                Status: Thriving
              </motion.div>
            </div>

            {/* Floating particles */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-8 -right-8 w-32 h-32 bg-primary/20 rounded-full blur-2xl"
            />
            <motion.div
              animate={{
                y: [0, 20, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-8 -left-8 w-40 h-40 bg-accent/20 rounded-full blur-2xl"
            />
          </motion.div>

          {/* Right Column - Feature Cards */}
          <div className="space-y-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="card group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all">
                      <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-navy mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center max-w-3xl mx-auto p-8 bg-gradient-to-r from-primary/10 via-accent/10 to-navy/10 rounded-2xl border-2 border-primary/20"
        >
          <p className="text-lg md:text-xl font-semibold text-navy">
            <span className="gradient-text">No competitor</span> integrates
            practitioner data, wearables, journals, and validated outcomes.{" "}
            <span className="text-primary">This is our moat.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
