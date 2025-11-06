"use client";

import { motion } from "framer-motion";
import { ArrowRight, Users, Heart, Briefcase } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="section bg-gradient-to-br from-primary/10 via-accent/5 to-navy/10 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -top-32 -left-32 w-96 h-96 bg-primary rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity, delay: 2 }}
          className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent rounded-full blur-3xl"
        />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Join the Movement Making{" "}
            <span className="gradient-text">Holistic Healthcare</span>
            <br />
            Evidence-Based
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Whether you&apos;re a practitioner, client, or partner—SANA has a
            solution for you.
          </p>
        </motion.div>

        {/* CTA Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {/* For Practitioners */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="card group hover:scale-105 transition-transform"
          >
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                <Users className="w-10 h-10 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-navy mb-3">
                For Practitioners
              </h3>
              <p className="text-gray-600 mb-6">
                Start your 30-day free trial. No credit card required. Set up in
                10 minutes.
              </p>

              <button className="btn btn-primary w-full mb-3">
                Join 500+ Practitioners
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>

              <p className="text-xs text-gray-500">
                Cancel anytime • Free support
              </p>
            </div>
          </motion.div>

          {/* For Clients */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="card group hover:scale-105 transition-transform"
          >
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center shadow-lg">
                <Heart className="w-10 h-10 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-navy mb-3">
                For Clients
              </h3>
              <p className="text-gray-600 mb-6">
                Find your perfect practitioner. Browse verified profiles and book
                instantly.
              </p>

              <button className="btn btn-accent w-full mb-3">
                Explore SANA Connect
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>

              <p className="text-xs text-gray-500">
                Free to start • No subscription required
              </p>
            </div>
          </motion.div>

          {/* For Partners */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="card group hover:scale-105 transition-transform"
          >
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-navy to-primary flex items-center justify-center shadow-lg">
                <Briefcase className="w-10 h-10 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-navy mb-3">
                For Investors & Partners
              </h3>
              <p className="text-gray-600 mb-6">
                Interested in partnering or investing? Let&apos;s talk about the
                future of healthcare.
              </p>

              <button className="btn btn-secondary w-full mb-3">
                Let&apos;s Talk
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>

              <p className="text-xs text-gray-500">
                Schedule a call • Response within 24h
              </p>
            </div>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-wrap justify-center items-center gap-8"
        >
          {[
            "GDPR Compliant",
            "ISO 27001",
            "NHS Integration Ready",
            "SOC 2 Type II",
          ].map((badge, index) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
              className="px-6 py-3 bg-white rounded-full shadow-md border border-sage/30"
            >
              <span className="text-navy font-semibold text-sm">{badge}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
