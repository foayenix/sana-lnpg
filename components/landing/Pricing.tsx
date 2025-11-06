"use client";

import { motion } from "framer-motion";
import { Check, Star, Zap, Crown } from "lucide-react";

export default function Pricing() {
  const practitionerPlans = [
    {
      name: "Basic",
      price: "£25",
      period: "/month",
      description: "Perfect for starting your practice",
      features: [
        "Up to 50 clients",
        "Essential booking tools",
        "Session notes",
        "Client portal",
        "Email support",
      ],
      icon: Check,
      highlighted: false,
    },
    {
      name: "Pro",
      price: "£50",
      period: "/month",
      description: "Most popular for growing practices",
      features: [
        "Unlimited clients",
        "Telehealth integration",
        "Advanced analytics",
        "Automated workflows",
        "SANA Index tracking",
        "Priority support",
        "API access",
      ],
      icon: Star,
      highlighted: true,
      badge: "Most Popular",
    },
    {
      name: "Premium",
      price: "£75",
      period: "/month",
      description: "For established multi-practitioner clinics",
      features: [
        "Everything in Pro",
        "White-label option",
        "Custom integrations",
        "Dedicated account manager",
        "Advanced security",
        "Research partnerships",
        "Custom training",
      ],
      icon: Crown,
      highlighted: false,
    },
  ];

  const clientPlans = [
    {
      name: "Free",
      price: "£0",
      period: "/month",
      features: [
        "Basic health tracking",
        "2 bookings per month",
        "Health journal",
        "View practitioner profiles",
      ],
    },
    {
      name: "SANA+",
      price: "£5",
      period: "/month",
      features: [
        "Unlimited bookings",
        "Full AI insights",
        "Wearable sync",
        "Health Graph access",
        "Priority support",
        "Advanced analytics",
      ],
      badge: "Best Value",
    },
  ];

  const additionalRevenue = [
    { label: "Marketplace Commission", value: "10%" },
    { label: "Research Licensing", value: "from £5,000/year" },
    { label: "Enterprise Plans", value: "from £500/month" },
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
            Simple, <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the plan that fits your needs. No hidden fees, cancel anytime.
          </p>
        </motion.div>

        {/* Practitioner Plans */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-navy mb-8">
            For Practitioners
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {practitionerPlans.map((plan, index) => {
              const Icon = plan.icon;
              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className={`relative card ${
                    plan.highlighted
                      ? "ring-4 ring-primary shadow-2xl scale-105"
                      : ""
                  }`}
                >
                  {/* Badge */}
                  {plan.badge && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-accent rounded-full text-white text-sm font-semibold shadow-lg">
                      {plan.badge}
                    </div>
                  )}

                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <div
                      className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                        plan.highlighted
                          ? "bg-gradient-to-br from-primary to-accent"
                          : "bg-primary/10"
                      }`}
                    >
                      <Icon
                        className={`w-8 h-8 ${
                          plan.highlighted ? "text-white" : "text-primary"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Plan Name */}
                  <h4 className="text-2xl font-bold text-center text-navy mb-2">
                    {plan.name}
                  </h4>
                  <p className="text-center text-gray-600 text-sm mb-6">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <span className="text-5xl font-bold gradient-text">
                      {plan.price}
                    </span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    className={`w-full ${
                      plan.highlighted ? "btn btn-primary" : "btn btn-secondary"
                    }`}
                  >
                    Get Started
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Client Plans */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-navy mb-8">
            For Clients
          </h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {clientPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className={`card ${plan.badge ? "ring-2 ring-accent" : ""}`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 right-6 px-3 py-1 bg-accent rounded-full text-white text-xs font-semibold">
                    {plan.badge}
                  </div>
                )}

                <h4 className="text-2xl font-bold text-navy mb-2">{plan.name}</h4>
                <div className="mb-6">
                  <span className="text-4xl font-bold gradient-text">
                    {plan.price}
                  </span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full ${
                    plan.badge ? "btn btn-accent" : "btn btn-secondary"
                  }`}
                >
                  {plan.name === "Free" ? "Sign Up Free" : "Upgrade Now"}
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Revenue Streams */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-gradient-to-r from-navy/10 to-primary/10 rounded-2xl p-8 max-w-4xl mx-auto"
        >
          <h3 className="text-xl font-bold text-center text-navy mb-6">
            Additional Revenue Streams
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {additionalRevenue.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                className="text-center p-4 bg-white rounded-xl shadow-md"
              >
                <p className="text-sm text-gray-600 mb-2">{item.label}</p>
                <p className="text-2xl font-bold text-primary">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-green-100 rounded-full">
            <Zap className="w-5 h-5 text-green-600" />
            <span className="text-green-800 font-semibold">
              30-Day Money-Back Guarantee
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
