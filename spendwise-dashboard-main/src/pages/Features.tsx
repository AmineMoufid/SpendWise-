// pages/Features.tsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LineChart,
  BarChart3,
  Shield,
  Target,
  PieChart,
  TrendingUp,
  TrendingDown,
  Wallet,
  Calendar,
  Download,
  Moon,
  Smartphone,
  Globe,
  Zap,
  Lock,
  Bell,
  Gift
} from "lucide-react";
import Navbar from "@/components/Navbar";

const features = [
  {
    category: "Tracking",
    items: [
      {
        icon: TrendingUp,
        title: "Income Tracking",
        description: "Easily record and categorize all your income sources."
      },
      {
        icon: TrendingDown,
        title: "Expense Management",
        description: "Keep track of every expense, big or small."
      },
      {
        icon: PieChart,
        title: "Spending Categories",
        description: "Organize transactions into custom categories."
      },
      {
        icon: Wallet,
        title: "Balance Overview",
        description: "See your current balance at a glance."
      }
    ]
  },
  {
    category: "Analysis",
    items: [
      {
        icon: BarChart3,
        title: "Real-time Dashboard",
        description: "Live updates of your financial status."
      },
      {
        icon: LineChart,
        title: "Monthly Reports",
        description: "Visual breakdown of your monthly spending."
      },
      {
        icon: Target,
        title: "Goal Tracking",
        description: "Set and track savings goals."
      },
      {
        icon: Calendar,
        title: "Monthly Overview",
        description: "See your finances organized by month."
      }
    ]
  },
  {
    category: "Security",
    items: [
      {
        icon: Shield,
        title: "Bank-level Security",
        description: "Your data is encrypted and secure."
      },
      {
        icon: Lock,
        title: "Private by Default",
        description: "We never share your information."
      },
      {
        icon: Bell,
        title: "Activity Alerts",
        description: "Stay informed about your account."
      }
    ]
  },
  {
    category: "Experience",
    items: [
      {
        icon: Zap,
        title: "Lightning Fast",
        description: "Smooth, responsive interface."
      },
      {
        icon: Moon,
        title: "Dark Mode",
        description: "Easy on the eyes, day and night."
      },
      {
        icon: Smartphone,
        title: "Mobile Friendly",
        description: "Works perfectly on all devices."
      },
      {
        icon: Download,
        title: "Export Data",
        description: "Download your data as CSV anytime."
      },
      {
        icon: Globe,
        title: "Access Anywhere",
        description: "Your data syncs across all devices."
      }
    ]
  }
];

export default function Features() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full px-4 py-2 mb-6">
              <Zap className="h-4 w-4" />
              <span className="text-sm font-medium">Powerful features</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Everything you need to
              <br />
              <span className="text-blue-600 dark:text-blue-400">master your money</span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Simple, powerful tools to track, analyze, and improve your financial health.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {features.map((category, categoryIndex) => (
            <div key={category.category} className="mb-16 last:mb-0">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-2xl font-bold text-gray-900 dark:text-white mb-8 pb-2 border-b border-gray-200 dark:border-gray-700"
              >
                {category.category}
              </motion.h2>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {category.items.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
                  >
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl w-fit mb-4">
                      <feature.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Highlighted Features */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Why users love SpendWise
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Features that make tracking your money a pleasure
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Monthly Organization",
                description: "All your transactions are automatically grouped by month, making it easy to see your spending patterns over time.",
                icon: Calendar
              },
              {
                title: "Visual Insights",
                description: "Clear, colorful charts help you understand where your money goes at a glance.",
                icon: PieChart
              },
              {
                title: "Free Forever",
                description: "No premium tiers, no hidden costs. Every feature is available to everyone, always.",
                icon: Gift
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-700 rounded-xl p-8 shadow-lg"
              >
                <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full w-fit mb-6">
                  <item.icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to try SpendWise?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Join thousands of users who already enjoy tracking their money.
          </p>
          <Link
            to="/register"
            className="inline-flex h-14 items-center gap-2 rounded-full bg-blue-600 px-8 text-base font-semibold text-white hover:bg-blue-700 transition-all hover:scale-105 shadow-lg shadow-blue-600/30"
          >
            Get Started Free
            <Zap className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}