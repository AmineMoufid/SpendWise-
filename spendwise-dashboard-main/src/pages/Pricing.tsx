// pages/Pricing.tsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Sparkles, Zap, Shield, Infinity, Heart, Star, Gift } from "lucide-react";
import Navbar from "@/components/Navbar";

const freeFeatures = [
  "Unlimited transactions",
  "Track income & expenses",
  "Monthly spending reports",
  "Real-time dashboard",
  "Dark mode support",
  "Data export (CSV)",
  "Email support",
  "Goal tracking",
  "Category management",
  "Mobile responsive",
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full px-4 py-2 mb-6">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">100% Free Forever</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Simple, transparent{" "}
              <span className="text-green-600 dark:text-green-400">pricing</span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              No hidden fees, no credit card required. Just a beautiful way to track your money.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Card */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-md mx-auto"
          >
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
              {/* Popular Badge */}
              <div className="bg-green-500 py-2 px-4 text-center">
                <span className="text-white font-semibold text-sm">✨ Most Popular ✨</span>
              </div>
              
              {/* Card Content */}
              <div className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Free Plan
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
            For everyone who wants to take control of their finances
                  </p>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                  <span className="text-6xl font-bold text-gray-900 dark:text-white">$0</span>
                  <span className="text-gray-600 dark:text-gray-400">/month</span>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {freeFeatures.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                        <Check className="h-3 w-3 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Link
                  to="/register"
                  className="block w-full py-4 px-6 bg-green-600 hover:bg-green-700 text-white font-semibold text-center rounded-xl transition-all hover:scale-105 shadow-lg shadow-green-600/30"
                >
                  Get Started Free
                </Link>

                <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
                  No credit card required • Cancel anytime
                </p>
              </div>
            </div>
          </motion.div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <Shield className="h-5 w-5" />
              <span className="text-sm">Bank-level security</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <Infinity className="h-5 w-5" />
              <span className="text-sm">Unlimited everything</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <Heart className="h-5 w-5" />
              <span className="text-sm">Made with love</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                q: "Is it really free?",
                a: "Yes! SpendWise is completely free to use. No hidden fees, no premium tiers."
              },
              {
                q: "How do you make money?",
                a: "We're a passion project by a software engineer who believes finance tools should be free for everyone."
              },
              {
                q: "Can I export my data?",
                a: "Absolutely! You can export all your transactions as CSV files anytime."
              },
              {
                q: "Is my data secure?",
                a: "Yes, we use industry-standard encryption and never share your data with third parties."
              },
              {
                q: "Do I need a credit card?",
                a: "No credit card required. Just sign up with your email and start tracking."
              },
              {
                q: "Can I use it on mobile?",
                a: "Yes! SpendWise is fully responsive and works great on all devices."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow-sm"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{faq.q}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to take control of your finances?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Join thousands of happy users who track their money with SpendWise.
          </p>
          <Link
            to="/register"
            className="inline-flex h-14 items-center gap-2 rounded-full bg-green-600 px-8 text-base font-semibold text-white hover:bg-green-700 transition-all hover:scale-105 shadow-lg shadow-green-600/30"
          >
            Get Started Free
            <Gift className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer Note */}
      <footer className="border-t border-gray-200 dark:border-gray-800 py-6 px-4">
        <div className="max-w-7xl mx-auto text-center text-sm text-gray-600 dark:text-gray-400">
          <p>SpendWise is and will always be free. No catch, no hidden fees. Just good software.</p>
        </div>
      </footer>
    </div>
  );
}