"use client";

import { motion } from "framer-motion";
import { AlertCircle, Layers, User, Building } from "lucide-react";

export default function Problem() {
  const problems = [
    {
      icon: User,
      title: "For Practitioners",
      description: "Using 5+ disconnected tools. Spending 40% of your time on admin instead of healing. No way to prove what works.",
      color: "primary",
    },
    {
      icon: Layers,
      title: "For Clients",
      description: "Can't tell who's credible. Wellness data scattered across apps. No connection between tracking and treatment.",
      color: "accent",
    },
    {
      icon: Building,
      title: "For Healthcare",
      description: "Zero infrastructure for CAM outcomes. No evidence for insurance reimbursement. Missed opportunity for preventive care.",
      color: "navy",
    },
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
            Complementary Medicine{" "}
            <span className="text-primary">Deserves Better</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The CAM industry is fragmented, unverified, and disconnected from
            modern healthcare infrastructure.
          </p>
        </motion.div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="card group hover:shadow-2xl"
              >
                <div
                  className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${
                    problem.color === "primary"
                      ? "bg-primary/10"
                      : problem.color === "accent"
                      ? "bg-accent/10"
                      : "bg-navy/10"
                  }`}
                >
                  <Icon
                    className={`w-8 h-8 ${
                      problem.color === "primary"
                        ? "text-primary"
                        : problem.color === "accent"
                        ? "text-accent"
                        : "text-navy"
                    }`}
                  />
                </div>
                <h3 className="text-xl font-bold mb-4 text-navy">
                  {problem.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {problem.description}
                </p>

                {/* Decorative element */}
                <motion.div
                  className="mt-6 w-full h-1 bg-gradient-to-r from-primary via-accent to-navy rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.4, duration: 0.8 }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Transformation Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-20 relative"
        >
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-sage/30 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-8 flex-wrap">
              {/* Before - Chaos */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="flex-1 min-w-[200px] text-center"
              >
                <div className="relative w-32 h-32 mx-auto mb-4">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                      className="absolute w-8 h-8 bg-red-500/20 rounded-lg"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                    />
                  ))}
                  <AlertCircle className="absolute inset-0 m-auto w-12 h-12 text-red-500" />
                </div>
                <p className="font-semibold text-navy">Before SANA</p>
                <p className="text-sm text-gray-600">Scattered & Chaotic</p>
              </motion.div>

              {/* Arrow */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.6 }}
                className="text-4xl text-primary"
              >
                →
              </motion.div>

              {/* After - Order */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="flex-1 min-w-[200px] text-center"
              >
                <div className="relative w-32 h-32 mx-auto mb-4">
                  {[0, 1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                      className="absolute w-6 h-6 bg-primary/30 rounded-full"
                      style={{
                        left: `${25 + i * 15}%`,
                        top: `${25 + i * 15}%`,
                      }}
                    />
                  ))}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                      S
                    </div>
                  </div>
                </div>
                <p className="font-semibold text-navy">With SANA</p>
                <p className="text-sm text-gray-600">Unified & Connected</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
