"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle, Users, TrendingUp, FileCheck, Star } from "lucide-react";

export default function SANAIndex() {
  const scoreComponents = [
    { label: "Verified Credentials", points: 20, color: "primary", icon: Award },
    { label: "Treatment Volume", points: 20, color: "accent", icon: Users },
    { label: "Client Outcomes", points: 40, color: "primary", highlighted: true, icon: TrendingUp },
    { label: "Data Completeness", points: 10, color: "navy", icon: FileCheck },
    { label: "Client Satisfaction", points: 10, color: "accent", icon: Star },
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
          <div className="inline-block px-4 py-2 bg-accent/10 rounded-full mb-4">
            <span className="text-accent font-semibold text-sm">
              🏆 Unique Differentiator
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            The World&apos;s First{" "}
            <span className="gradient-premium-text">Credibility Score</span>
            <br />
            for Holistic Practitioners
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Like an h-index for academics or surgeon report cards—SANA Index
            brings transparency and trust to complementary medicine.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Animated Score Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-sage/20 to-accent/10 rounded-2xl p-8 shadow-2xl border border-sage/30">
              {/* Main Score Circle */}
              <div className="flex items-center justify-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", duration: 1, delay: 0.3 }}
                  className="relative w-48 h-48"
                >
                  {/* Background Circle */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="#E8F5E9"
                      strokeWidth="16"
                      fill="none"
                    />
                    {/* Animated Progress Circle */}
                    <motion.circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="url(#gradient)"
                      strokeWidth="16"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 88}
                      initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
                      whileInView={{ strokeDashoffset: 2 * Math.PI * 88 * 0.15 }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0A5C3E" />
                        <stop offset="50%" stopColor="#F5A623" />
                        <stop offset="100%" stopColor="#0A5C3E" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Center Score */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.p
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", duration: 1, delay: 0.8 }}
                      className="text-6xl font-bold gradient-text"
                    >
                      85
                    </motion.p>
                    <p className="text-sm text-gray-600 font-semibold mt-1">
                      SANA Index
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Score Breakdown */}
              <div className="space-y-4">
                {scoreComponents.map((component, index) => {
                  const Icon = component.icon;
                  const percentage = (component.points / 100) * 100;

                  return (
                    <motion.div
                      key={component.label}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                      className={`p-4 rounded-xl ${
                        component.highlighted
                          ? "bg-primary/10 border-2 border-primary"
                          : "bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Icon
                            className={`w-5 h-5 ${
                              component.color === "primary"
                                ? "text-primary"
                                : component.color === "accent"
                                ? "text-accent"
                                : "text-navy"
                            }`}
                          />
                          <span className="font-semibold text-navy text-sm">
                            {component.label}
                          </span>
                        </div>
                        <span className="text-lg font-bold text-primary">
                          {component.points}
                          <span className="text-sm text-gray-600"> pts</span>
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: "easeOut", delay: 0.8 + index * 0.1 }}
                          className={`h-full rounded-full ${
                            component.color === "primary"
                              ? "bg-primary"
                              : component.color === "accent"
                              ? "bg-accent"
                              : "bg-navy"
                          }`}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Most Important Label */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="mt-6 p-4 bg-primary rounded-xl text-white text-center"
              >
                <p className="text-sm font-semibold flex items-center justify-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Client Outcomes Weighted Most (40%)
                </p>
              </motion.div>
            </div>

            {/* Floating Decorations */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-6 -right-6 w-24 h-24 bg-accent/20 rounded-full blur-2xl"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl"
            />
          </motion.div>

          {/* Right Column - Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-3xl font-bold text-navy mb-4">
                Transparency Through Data
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                The SANA Index is a comprehensive credibility score that helps
                clients find the best practitioners and helps practitioners
                demonstrate their expertise.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4">
              {[
                {
                  title: "For Clients",
                  description: "Make informed decisions based on verified credentials and real outcomes",
                  icon: Users,
                },
                {
                  title: "For Practitioners",
                  description: "Stand out with a score that reflects your expertise and results",
                  icon: Award,
                },
                {
                  title: "For Healthcare",
                  description: "First standardized credibility metric for CAM practitioners",
                  icon: TrendingUp,
                },
              ].map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15, duration: 0.6 }}
                    className="flex items-start gap-4 p-4 bg-sage/20 rounded-xl"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy mb-1">{benefit.title}</h4>
                      <p className="text-gray-600 text-sm">{benefit.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="pt-6"
            >
              <button className="btn btn-primary w-full md:w-auto">
                Calculate Your SANA Index
                <Award className="ml-2 w-5 h-5" />
              </button>
              <p className="text-sm text-gray-600 mt-3">
                See how your score would look with our interactive calculator
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
