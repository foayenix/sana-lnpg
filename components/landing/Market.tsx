"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Building, DollarSign } from "lucide-react";

export default function Market() {
  const opportunities = [
    {
      icon: Users,
      value: "50,000+",
      label: "UK CAM Practitioners",
      sublabel: "Target: £30M SAM",
      color: "primary",
    },
    {
      icon: TrendingUp,
      value: "40%",
      label: "UK Adults Use CAM",
      sublabel: "21.2M potential users",
      color: "accent",
    },
    {
      icon: Building,
      value: "£2B",
      label: "NHS Digital Investment",
      sublabel: "NHS integration ready",
      color: "navy",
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
          <div className="inline-block px-4 py-2 bg-accent/10 rounded-full mb-4">
            <span className="text-accent font-semibold text-sm">
              📈 Market Opportunity
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-premium-text">£37.6 Billion</span> Market by 2030
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The CAM industry is booming post-COVID, with massive growth in
            wellness technology and preventive healthcare.
          </p>
        </motion.div>

        {/* Opportunity Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {opportunities.map((opp, index) => {
            const Icon = opp.icon;
            return (
              <motion.div
                key={opp.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="card text-center"
              >
                <div
                  className={`w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center ${
                    opp.color === "primary"
                      ? "bg-primary/10"
                      : opp.color === "accent"
                      ? "bg-accent/10"
                      : "bg-navy/10"
                  }`}
                >
                  <Icon
                    className={`w-10 h-10 ${
                      opp.color === "primary"
                        ? "text-primary"
                        : opp.color === "accent"
                        ? "text-accent"
                        : "text-navy"
                    }`}
                  />
                </div>

                <motion.h3
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.3, type: "spring", duration: 0.8 }}
                  className={`text-4xl md:text-5xl font-bold mb-2 ${
                    opp.color === "primary"
                      ? "text-primary"
                      : opp.color === "accent"
                      ? "text-accent"
                      : "text-navy"
                  }`}
                >
                  {opp.value}
                </motion.h3>

                <p className="text-xl font-bold text-navy mb-1">{opp.label}</p>
                <p className="text-sm text-gray-600">{opp.sublabel}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Growth Chart Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl p-8 shadow-xl border border-sage/30 max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-navy mb-8 text-center">
            CAM Market Growth Projection
          </h3>

          {/* Simple Bar Chart */}
          <div className="space-y-6">
            {[
              { year: "2024", value: 60, amount: "£28.6B" },
              { year: "2026", value: 75, amount: "£31.2B" },
              { year: "2028", value: 90, amount: "£34.8B" },
              { year: "2030", value: 100, amount: "£37.6B" },
            ].map((data, index) => (
              <div key={data.year}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-navy">{data.year}</span>
                  <span className="font-bold text-primary">{data.amount}</span>
                </div>
                <div className="h-8 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${data.value}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-end pr-4"
                  >
                    <TrendingUp className="w-5 h-5 text-white" />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>

          {/* Post-COVID Boom Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-8 p-6 bg-gradient-to-r from-accent/10 to-primary/10 rounded-xl"
          >
            <p className="text-center text-navy font-semibold">
              <span className="text-accent">📊 Post-COVID Wellness Boom:</span>{" "}
              The pandemic accelerated CAM adoption by 5 years, with digital
              health tracking now mainstream.
            </p>
          </motion.div>
        </motion.div>

        {/* Investor Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 grid md:grid-cols-4 gap-6"
        >
          {[
            { label: "Total Addressable Market", value: "£37.6B" },
            { label: "Serviceable Available Market", value: "£30M" },
            { label: "Year-over-Year Growth", value: "12.3%" },
            { label: "Digital Health Adoption", value: "68%" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
              className="text-center p-6 bg-gradient-to-br from-white to-sage/10 rounded-xl shadow-md border border-sage/30"
            >
              <DollarSign className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="text-2xl font-bold gradient-text mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
