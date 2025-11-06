"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Users, TrendingUp, Shield } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-sage/20 via-white to-sage/10">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      <div className="container relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block mb-6 px-4 py-2 bg-primary/10 rounded-full"
            >
              <span className="text-primary font-semibold text-sm">
                🌿 Evidence-Based Healing Platform
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Turn{" "}
              <span className="gradient-text">Holistic Care</span>
              <br />
              Into Evidence-Based Medicine
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
              The unified platform connecting{" "}
              <strong className="text-primary">50,000+ CAM practitioners</strong>,
              millions of wellness journeys, and breakthrough research that&apos;s
              changing healthcare.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12 justify-center lg:justify-start">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary text-lg px-8 py-4"
              >
                Start Your Practice
                <ArrowRight className="ml-2 w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-secondary text-lg px-8 py-4"
              >
                Find Your Practitioner
              </motion.button>
            </div>

            {/* Trust Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="flex items-center gap-2 justify-center lg:justify-start"
              >
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-sm text-gray-600">
                  <strong className="text-foreground">500+</strong> verified practitioners
                </span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex items-center gap-2 justify-center lg:justify-start"
              >
                <Users className="w-5 h-5 text-primary" />
                <span className="text-sm text-gray-600">
                  <strong className="text-foreground">10,000+</strong> wellness journeys
                </span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="flex items-center gap-2 justify-center lg:justify-start"
              >
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm text-gray-600">NHS Integration Ready</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Animated Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-sage/30">
              {/* Health Graph Visualization */}
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-navy">Wellness Data Flow</h3>
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-3 h-3 bg-green-500 rounded-full"
                  />
                </div>

                {/* Practitioner Section */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="flex items-center gap-4 p-4 bg-sage/30 rounded-xl"
                >
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-navy">Practitioner</p>
                    <p className="text-sm text-gray-600">Session notes & insights</p>
                  </div>
                  <TrendingUp className="w-5 h-5 text-primary" />
                </motion.div>

                {/* Data Flow Arrow */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex justify-center"
                >
                  <div className="w-0.5 h-12 bg-gradient-to-b from-primary to-accent" />
                </motion.div>

                {/* Client Section */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="flex items-center gap-4 p-4 bg-accent/10 rounded-xl"
                >
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-navy">Client</p>
                    <p className="text-sm text-gray-600">Real-time tracking</p>
                  </div>
                  <TrendingUp className="w-5 h-5 text-accent" />
                </motion.div>

                {/* Data Flow Arrow */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  className="flex justify-center"
                >
                  <div className="w-0.5 h-12 bg-gradient-to-b from-accent to-primary" />
                </motion.div>

                {/* Research Section */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="flex items-center gap-4 p-4 bg-navy/10 rounded-xl"
                >
                  <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-navy">Research</p>
                    <p className="text-sm text-gray-600">Evidence generation</p>
                  </div>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <TrendingUp className="w-5 h-5 text-navy" />
                  </motion.div>
                </motion.div>

                {/* Stats at bottom */}
                <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
                  <div className="text-center">
                    <motion.p
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.2, duration: 0.6 }}
                      className="text-2xl font-bold text-primary"
                    >
                      89%
                    </motion.p>
                    <p className="text-xs text-gray-600 mt-1">Improvement</p>
                  </div>
                  <div className="text-center">
                    <motion.p
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.3, duration: 0.6 }}
                      className="text-2xl font-bold text-accent"
                    >
                      2M+
                    </motion.p>
                    <p className="text-xs text-gray-600 mt-1">Data Points</p>
                  </div>
                  <div className="text-center">
                    <motion.p
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.4, duration: 0.6 }}
                      className="text-2xl font-bold text-navy"
                    >
                      99%
                    </motion.p>
                    <p className="text-xs text-gray-600 mt-1">Accuracy</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating particles effect */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-4 -right-4 w-20 h-20 bg-accent/20 rounded-full blur-xl"
            />
            <motion.div
              animate={{
                y: [0, 20, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
