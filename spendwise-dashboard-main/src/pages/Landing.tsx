// pages/Landing.tsx
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  ArrowRight,
  Check,
  Sparkles,
  ArrowUpRight,
  CreditCard,
  LineChart,
  PiggyBank,
  Target,
  Globe,
  Star,
  Heart,
  Coffee,
} from "lucide-react";
import Navbar from "@/components/Navbar";

// High-quality, bright, clear images from Unsplash
const heroImage = "https://images.unsplash.com/photo-1678554832890-2ea5d37278af?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const dashboardImage = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2940&auto=format&fit=crop"; // Colorful dashboard on tablet
const mobileImage = "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2940&auto=format&fit=crop"; // Phone with finance app - bright
const analyticsImage = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2940&auto=format&fit=crop"; // Analytics on laptop - bright
const securityImage = "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2940&auto=format&fit=crop"; // Security concept - bright
const savingsImage = "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=2940&auto=format&fit=crop"; // Piggy bank and phone - bright
const ctaImage = "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2940&auto=format&fit=crop"; // Financial planning - bright

const features = [
  {
    icon: LineChart,
    title: "Track Income & Expenses",
    description: "Monitor every dollar with precision. Categorize and visualize where your money flows.",
    image: dashboardImage,
    color: "from-green-500 to-emerald-400",
  },
  {
    icon: BarChart3,
    title: "Real-time Dashboard",
    description: "Instant insights with live summaries of your balance, income, and spending.",
    image: analyticsImage,
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your financial data is encrypted end-to-end. Only you have access.",
    image: securityImage,
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Target,
    title: "Goal Tracking",
    description: "Set savings goals and watch your progress in real-time.",
    image: savingsImage,
    color: "from-orange-500 to-red-400",
  },
];

const benefits = [
  { icon: Sparkles, text: "Free forever — no hidden fees", color: "text-yellow-500" },
  { icon: Zap, text: "Setup in 30 seconds", color: "text-blue-500" },
  { icon: Shield, text: "Bank-level security", color: "text-purple-500" },
  { icon: Globe, text: "Access anywhere, anytime", color: "text-green-500" },
  { icon: PiggyBank, text: "Smart savings insights", color: "text-pink-500" },
  { icon: CreditCard, text: "Connect all your accounts", color: "text-orange-500" },
];

const stats = [
  { value: "$2.5B+", label: "Transactions tracked", icon: TrendingUp },
  { value: "500K+", label: "Active users", icon: Heart },
  { value: "4.9★", label: "App Store rating", icon: Star },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Small Business Owner",
    content: "SpendWise transformed how I manage my business finances. It's simple, beautiful, and free!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Software Engineer",
    content: "Finally a finance app that doesn't try to sell me things. Just pure, simple tracking.",
    rating: 5,
  },
  {
    name: "Emma Davis",
    role: "Freelancer",
    content: "I've tried every budgeting app out there. SpendWise is by far the most intuitive.",
    rating: 5,
  },
];

export default function Landing() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />

      {/* Hero Section - Bright and Clear */}
      <section ref={targetRef} className="relative h-screen overflow-hidden">
        {/* Background Image with Light Overlay */}
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/20 via-transparent to-white/20 dark:to-gray-900/20 z-10" />
          <img
            src={heroImage}
            alt="Financial planning"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Hero Content */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative z-20 h-full flex items-center justify-center text-center px-4"
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md rounded-full px-4 py-2 mb-8 shadow-lg border border-white/50"
            >
              <Sparkles className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-900">
                Introducing SpendWise 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-gray-900 mb-6"
            >
              Take control of
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                your finances
              </span>
            </motion.h1>

            <motion.p
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.4 }}
  className="text-xl sm:text-2xl text-white max-w-2xl mx-auto mb-10"
>
  The most beautiful way to track your money. Simple, secure, and
  completely free.
</motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/register"
                className="group w-full sm:w-auto inline-flex h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 text-base font-semibold text-white hover:from-blue-700 hover:to-cyan-600 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
              >
                Get started free
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-base font-medium text-gray-900 border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 transition-all shadow-lg hover:shadow-xl"
              >
                Sign in
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
className="flex items-center justify-center gap-6 mt-12 text-sm text-white"            >
              <span className="flex items-center gap-1">
                <Check className="h-4 w-4 text-green-500" /> No credit card
              </span>
              <span className="flex items-center gap-1">
                <Check className="h-4 w-4 text-green-500" /> Free forever
              </span>
              <span className="flex items-center gap-1">
                <Check className="h-4 w-4 text-green-500" /> Secure
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-white/70 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Bar with Icons */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-600 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center text-white"
              >
                <stat.icon className="h-6 w-6 mx-auto mb-2 opacity-80" />
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-white/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid - Improved Cards */}
      <section className="py-24 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold mb-3 block">
              Features
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Everything you need to
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                budget smarter
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
              Powerful features wrapped in a clean, intuitive interface.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-200 dark:border-gray-700"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent`} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className={`inline-flex p-2 rounded-full bg-gradient-to-r ${feature.color} mb-3 shadow-lg`}>
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-white/80 text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section - Redesigned */}
      <section className="py-24 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold mb-3 block">
                Why Choose Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Bank-grade security,
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                  consumer-grade experience
                </span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
                We've combined the security you expect from a bank with the
                beautiful design you deserve. No complicated menus, no hidden fees.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.text}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, x: 5 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all cursor-default"
                  >
                    <div className={`p-2 rounded-full bg-gradient-to-br from-blue-500/10 to-cyan-500/10`}>
                      <benefit.icon className={`h-5 w-5 ${benefit.color}`} />
                    </div>
                    <span className="font-medium text-gray-900 dark:text-white text-sm">
                      {benefit.text}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 border-2 border-white dark:border-gray-800 flex items-center justify-center text-white text-xs font-bold"
                    >
                      {['S', 'M', 'C', 'J'][i-1]}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-bold text-gray-900 dark:text-white">10,000+</span> happy users
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur-3xl opacity-30 animate-pulse" />
              <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-2 shadow-2xl">
                <img
                  src={mobileImage}
                  alt="Mobile App"
                  className="rounded-xl"
                />
                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-full p-3 shadow-xl">
                  <div className="bg-green-500 rounded-full p-2">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-full p-3 shadow-xl">
                  <div className="bg-blue-500 rounded-full p-2">
                    <Zap className="h-4 w-4 text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold mb-3 block">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Loved by thousands
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Don't just take our word for it — hear from some of our happy users.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4">{testimonial.content}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Bright and Clean */}
      <section className="relative py-32 px-4 overflow-hidden">
        {/* Background with overlay */}
        <div className="absolute inset-0">
          <img
            src={ctaImage}
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/95 to-cyan-600/95" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur mb-8"
            >
              <Sparkles className="h-8 w-8 text-white" />
            </motion.div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              Ready to get started?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
              Join thousands of users who trust SpendWise to manage their
              finances effectively.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="group inline-flex h-14 items-center gap-2 rounded-full bg-white px-8 text-base font-semibold text-gray-900 hover:bg-gray-100 transition-all hover:scale-105 shadow-2xl"
              >
                Get started for free
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
              <Link
                to="/features"
                className="inline-flex h-14 items-center justify-center rounded-full border-2 border-white/30 px-8 text-base font-medium text-white hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                Learn more
              </Link>
            </div>

            {/* Feature list */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-white/80 text-sm">
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-white" />
                No credit card
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-white" />
                Free forever
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-white" />
                Cancel anytime
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-white" />
                256-bit encryption
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer - Improved */}
      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center">
                  <span className="text-white font-bold">S</span>
                </div>
                <span className="font-bold text-lg">SpendWise</span>
              </div>
              <p className="text-sm text-gray-400 mb-4">
                The most beautiful way to track your money.
              </p>
              <div className="flex items-center gap-3">
                <Coffee className="h-4 w-4 text-gray-400" />
                <span className="text-xs text-gray-400">Made with ☕ in California</span>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link to="/demo" className="hover:text-white transition-colors">Demo</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/help" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link to="/status" className="hover:text-white transition-colors">Status</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link to="/terms" className="hover:text-white transition-colors">Terms</Link></li>
                <li><Link to="/security" className="hover:text-white transition-colors">Security</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-800">
            <span className="text-sm text-gray-400">
              © 2026 SpendWise. All rights reserved.
            </span>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <span className="text-xs text-gray-500">v2.0.0</span>
              <span className="text-xs text-gray-500">•</span>
              <span className="text-xs text-gray-500">Made with ❤️ for financial freedom</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}