"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Store, Smartphone, BarChart3, Calendar, MessageSquare, TrendingUp } from "lucide-react";

interface Tab {
  id: string;
  name: string;
  title: string;
  description: string;
  stats: { value: string; label: string }[];
  icon: React.ElementType;
  image: string;
}

export default function Solution() {
  const tabs: Tab[] = [
    {
      id: "market",
      name: "SANA Market",
      title: "Practice management that lets you focus on healing",
      description: "Beautiful practitioner profiles, seamless booking, automated session notes, and comprehensive client dashboards.",
      stats: [
        { value: "2x more", label: "bookings" },
        { value: "60% less", label: "admin time" },
        { value: "£600/year", label: "avg revenue increase" },
      ],
      icon: Store,
      image: "/images/market.png",
    },
    {
      id: "connect",
      name: "SANA Connect",
      title: "Your entire wellness journey, in one place",
      description: "Track 20+ health metrics, get AI-powered insights, and connect seamlessly with verified practitioners.",
      stats: [
        { value: "20+", label: "health metrics" },
        { value: "AI-powered", label: "insights" },
        { value: "Verified", label: "practitioners" },
      ],
      icon: Smartphone,
      image: "/images/connect.png",
    },
    {
      id: "evidence",
      name: "SANA Evidence",
      title: "Transform practice into research-grade evidence",
      description: "The first AI research infrastructure for CAM with outcome graphs, SANA Index, and Health Graph visualization.",
      stats: [
        { value: "First AI", label: "research infrastructure" },
        { value: "99%", label: "verification accuracy" },
        { value: "Leading", label: "research partnerships" },
      ],
      icon: BarChart3,
      image: "/images/evidence.png",
    },
  ];

  const [activeTab, setActiveTab] = useState<string>(tabs[0].id);
  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];
  const ActiveIcon = currentTab.icon;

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
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Three Platforms. One Ecosystem.{" "}
            <span className="gradient-text">Real Results.</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            SANA unifies practice management, client wellness tracking, and
            research infrastructure into a seamless platform.
          </p>
        </motion.div>

        {/* Tab Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {tabs.map((tab) => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-primary text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <TabIcon className="w-5 h-5" />
                {tab.name}
              </button>
            );
          })}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left Column - Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/10 rounded-full">
                <ActiveIcon className="w-5 h-5 text-primary" />
                <span className="text-primary font-semibold">
                  {currentTab.name}
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-navy">
                {currentTab.title}
              </h3>

              <p className="text-lg text-gray-600 leading-relaxed">
                {currentTab.description}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                {currentTab.stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="text-center p-4 bg-sage/30 rounded-xl"
                  >
                    <p className="text-xl md:text-2xl font-bold text-primary mb-1">
                      {stat.value}
                    </p>
                    <p className="text-xs md:text-sm text-gray-600">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              <button className="btn btn-primary mt-6">
                Learn More
                <TrendingUp className="ml-2 w-5 h-5" />
              </button>
            </div>

            {/* Right Column - Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-sage/20 to-primary/10 rounded-2xl p-8 shadow-xl border border-sage/30">
                {/* Placeholder for actual product screenshots */}
                {activeTab === "market" && (
                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-6 shadow-md">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-primary rounded-full" />
                        <div>
                          <div className="h-4 bg-gray-200 rounded w-32 mb-2" />
                          <div className="h-3 bg-gray-100 rounded w-24" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 bg-gray-100 rounded w-full" />
                        <div className="h-3 bg-gray-100 rounded w-3/4" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white rounded-xl p-4 shadow-md">
                        <Calendar className="w-8 h-8 text-primary mb-2" />
                        <div className="h-3 bg-gray-100 rounded w-full" />
                      </div>
                      <div className="bg-white rounded-xl p-4 shadow-md">
                        <MessageSquare className="w-8 h-8 text-accent mb-2" />
                        <div className="h-3 bg-gray-100 rounded w-full" />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "connect" && (
                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-6 shadow-md">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-navy">Health Score</h4>
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-3xl font-bold text-primary"
                        >
                          78
                        </motion.span>
                      </div>
                      <div className="h-4 bg-gradient-to-r from-primary to-accent rounded-full" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {["Sleep", "Energy", "Stress", "Nutrition"].map((metric) => (
                        <div key={metric} className="bg-white rounded-xl p-4 shadow-md">
                          <p className="text-sm text-gray-600 mb-2">{metric}</p>
                          <div className="h-2 bg-primary/30 rounded-full">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "70%" }}
                              transition={{ duration: 1 }}
                              className="h-full bg-primary rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "evidence" && (
                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-6 shadow-md">
                      <h4 className="font-semibold text-navy mb-4">SANA Index</h4>
                      <div className="flex items-center justify-center">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", duration: 1 }}
                          className="relative w-32 h-32"
                        >
                          <svg className="w-full h-full transform -rotate-90">
                            <circle
                              cx="64"
                              cy="64"
                              r="56"
                              stroke="#E8F5E9"
                              strokeWidth="12"
                              fill="none"
                            />
                            <motion.circle
                              cx="64"
                              cy="64"
                              r="56"
                              stroke="#0A5C3E"
                              strokeWidth="12"
                              fill="none"
                              strokeDasharray={2 * Math.PI * 56}
                              initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
                              animate={{ strokeDashoffset: 2 * Math.PI * 56 * 0.15 }}
                              transition={{ duration: 2, ease: "easeOut" }}
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-3xl font-bold text-primary">85</span>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-md space-y-2">
                      {[
                        { label: "Credentials", value: 20 },
                        { label: "Outcomes", value: 40 },
                        { label: "Volume", value: 20 },
                      ].map((item) => (
                        <div key={item.label}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600">{item.label}</span>
                            <span className="font-semibold">{item.value} pts</span>
                          </div>
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${(item.value / 40) * 100}%` }}
                              transition={{ duration: 1.5, ease: "easeOut" }}
                              className="h-full bg-primary"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Decorative elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 -right-4 w-16 h-16 bg-accent/20 rounded-full blur-xl"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-4 -left-4 w-20 h-20 bg-primary/20 rounded-full blur-xl"
                />
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
