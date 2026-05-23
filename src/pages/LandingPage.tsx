import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Menu,
  X,
  ArrowRight,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Instagram,
  Twitter,
  Linkedin,
  Github,
  ArrowUpRight,
  FolderKanban,
  Zap,
  Users,
  LayoutDashboard,
  CheckCircle2,
  BarChart3,
  Shield,
  Clock,
  Target,
  Layers,
  Star,
} from "lucide-react";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemFadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`sticky top-0 z-50 w-full border-b border-gray-100 bg-white/90 backdrop-blur-xl transition-shadow ${
          scrollY > 50 ? "shadow-md shadow-gray-200/50" : ""
        }`}
      >
        <div className="max-w-6xl mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            <Link to="/" className="flex items-center space-x-2.5 group">
              <motion.div
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-sm shadow-blue-500/20"
              >
                <FolderKanban className="h-5 w-5 text-white" />
              </motion.div>
              <span className="font-semibold text-lg text-gray-800 tracking-tight">
                Project Manager
              </span>
            </Link>
          </div>
          <nav className="hidden md:flex gap-6">
            {["Features", "How It Works", "Testimonials", "Pricing"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
                >
                  {item}
                </a>
              )
            )}
          </nav>
          <div className="hidden md:flex items-center gap-2">
            <Link
              to="/login"
              className="inline-flex h-9 items-center px-4 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="inline-flex h-9 items-center px-4 text-sm font-medium text-white bg-gradient-to-b from-blue-600 to-blue-700 rounded-lg hover:brightness-110 transition shadow-sm shadow-blue-500/20"
            >
              Get Started Free
            </Link>
          </div>
          <button
            className="flex md:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-white md:hidden"
        >
          <div className="flex h-16 items-center justify-between px-4">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                <FolderKanban className="h-5 w-5 text-white" />
              </div>
              <span className="font-semibold text-lg text-gray-800">
                Project Manager
              </span>
            </Link>
            <button
              onClick={toggleMenu}
              className="p-2 rounded-lg hover:bg-gray-100"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <motion.nav
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="px-4 grid gap-1 py-4"
          >
            {["Features", "How It Works", "Testimonials", "Pricing"].map(
              (item, i) => (
                <motion.div key={i} variants={itemFadeIn}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50"
                    onClick={toggleMenu}
                  >
                    {item}
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </a>
                </motion.div>
              )
            )}
            <motion.div
              variants={itemFadeIn}
              className="flex flex-col gap-2 pt-4 border-t border-gray-100 mt-2"
            >
              <Link
                to="/login"
                onClick={toggleMenu}
                className="block text-center px-4 py-2.5 text-sm font-medium text-gray-700 rounded-xl hover:bg-gray-50 transition-colors border border-gray-200"
              >
                Log In
              </Link>
              <Link
                to="/register"
                onClick={toggleMenu}
                className="block text-center px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-b from-blue-600 to-blue-700 rounded-xl hover:brightness-110 transition shadow-sm"
              >
                Get Started Free
              </Link>
            </motion.div>
          </motion.nav>
        </motion.div>
      )}

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-16 md:py-24 lg:py-32 overflow-hidden relative">
          {/* Subtle gradient orbs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 relative">
            <div className="grid gap-8 lg:grid-cols-[1fr_500px] items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="flex flex-col justify-center space-y-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center self-start rounded-full bg-blue-50 border border-blue-100 px-4 py-1.5 text-sm text-blue-700 font-medium"
                >
                  <Zap className="mr-1.5 h-3.5 w-3.5" />
                  Project Management, Simplified
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl text-gray-900 leading-[1.1]"
                >
                  Manage projects with{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    clarity & speed
                  </span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.4 }}
                  className="max-w-[540px] text-gray-500 text-lg leading-relaxed"
                >
                  Create projects, assign tasks, track progress, and
                  collaborate with your team — all in one beautiful,
                  intuitive workspace.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.6 }}
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <Link
                    to="/register"
                    className="inline-flex h-12 items-center justify-center px-6 text-sm font-medium text-white bg-gradient-to-b from-blue-600 to-blue-700 rounded-xl hover:brightness-110 transition shadow-lg shadow-blue-500/25 group"
                  >
                    Start Free — No Credit Card
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href="#how-it-works"
                    className="inline-flex h-12 items-center justify-center px-6 text-sm font-medium text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition"
                  >
                    See How It Works
                  </a>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.8 }}
                  className="flex items-center gap-6 pt-2 text-sm text-gray-400"
                >
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Free forever plan
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    No setup required
                  </span>
                  <span className="hidden sm:flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Cancel anytime
                  </span>
                </motion.div>
              </motion.div>

              {/* Hero Illustration - Dashboard Preview */}
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="hidden lg:flex items-center justify-center"
              >
                <div className="relative w-full">
                  {/* Mock Dashboard Card */}
                  <div className="rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-200/60 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                          <LayoutDashboard className="w-4 h-4 text-blue-600" />
                        </div>
                        <span className="font-semibold text-gray-800 text-sm">
                          My Projects
                        </span>
                      </div>
                      <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full font-medium">
                        3 Active
                      </span>
                    </div>
                    {/* Mini Project Cards */}
                    {[
                      {
                        name: "Website Redesign",
                        progress: 75,
                        color: "blue",
                        members: 4,
                      },
                      {
                        name: "Mobile App Launch",
                        progress: 45,
                        color: "indigo",
                        members: 6,
                      },
                      {
                        name: "Marketing Campaign",
                        progress: 90,
                        color: "emerald",
                        members: 3,
                      },
                    ].map((project, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.15 }}
                        className="rounded-xl border border-gray-100 p-4 hover:shadow-md transition-shadow group cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                            {project.name}
                          </span>
                          <div className="flex -space-x-1.5">
                            {Array.from({ length: Math.min(project.members, 3) }).map(
                              (_, j) => (
                                <div
                                  key={j}
                                  className={`w-6 h-6 rounded-full border-2 border-white ${
                                    j === 0
                                      ? "bg-blue-200"
                                      : j === 1
                                      ? "bg-indigo-200"
                                      : "bg-emerald-200"
                                  }`}
                                />
                              )
                            )}
                            {project.members > 3 && (
                              <div className="w-6 h-6 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] text-gray-500 font-medium">
                                +{project.members - 3}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${project.progress}%` }}
                            transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                            className={`h-full rounded-full ${
                              project.color === "blue"
                                ? "bg-blue-500"
                                : project.color === "indigo"
                                ? "bg-indigo-500"
                                : "bg-emerald-500"
                            }`}
                          />
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-gray-400">
                            {project.progress}% complete
                          </span>
                          <span className="text-xs text-gray-400">
                            {project.members} members
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  {/* Floating notification */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, x: -20 }}
                    whileInView={{ opacity: 1, y: 0, x: -20 }}
                    transition={{ delay: 1.2 }}
                    className="absolute -bottom-4 -left-8 bg-white rounded-xl border border-gray-200 shadow-lg p-3 flex items-center gap-2.5"
                  >
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-800">
                        Task completed!
                      </p>
                      <p className="text-[10px] text-gray-400">Just now</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="w-full py-10 border-y border-gray-100 bg-gray-50/50">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: "10K+", label: "Projects Created" },
              { number: "50K+", label: "Tasks Completed" },
              { number: "5K+", label: "Active Teams" },
              { number: "99.9%", label: "Uptime" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={itemFadeIn}
                className="text-center"
              >
                <p className="text-3xl font-bold text-gray-900">{stat.number}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-6xl mx-auto px-4"
          >
            <div className="text-center space-y-4 mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-4 py-1.5 text-sm text-blue-700 font-medium"
              >
                Features
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-3xl font-bold tracking-tight sm:text-4xl text-gray-900"
              >
                Everything you need to ship faster
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mx-auto max-w-2xl text-gray-500 text-lg"
              >
                From task tracking to team collaboration, we've built every
                tool your team needs to deliver projects on time.
              </motion.p>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {[
                {
                  icon: <LayoutDashboard className="h-6 w-6 text-blue-600" />,
                  title: "Project Dashboard",
                  description:
                    "Get a bird's-eye view of all your projects, deadlines, and team progress in one clean dashboard.",
                  color: "blue",
                },
                {
                  icon: <Target className="h-6 w-6 text-indigo-600" />,
                  title: "Task Management",
                  description:
                    "Create, assign, and track tasks with deadlines, priorities, and real-time status updates.",
                  color: "indigo",
                },
                {
                  icon: <Users className="h-6 w-6 text-violet-600" />,
                  title: "Team Collaboration",
                  description:
                    "Invite team members, assign roles, and collaborate seamlessly across all your projects.",
                  color: "violet",
                },
                {
                  icon: <BarChart3 className="h-6 w-6 text-emerald-600" />,
                  title: "Progress Tracking",
                  description:
                    "Visualize project progress with charts, completion percentages, and milestone tracking.",
                  color: "emerald",
                },
                {
                  icon: <Shield className="h-6 w-6 text-amber-600" />,
                  title: "Role-Based Access",
                  description:
                    "Control who can view, edit, or manage projects with granular role permissions.",
                  color: "amber",
                },
                {
                  icon: <Clock className="h-6 w-6 text-rose-600" />,
                  title: "Deadline Alerts",
                  description:
                    "Never miss a deadline with smart notifications and automated reminders for your team.",
                  color: "rose",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemFadeIn}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="group relative overflow-hidden rounded-2xl border border-gray-100 p-6 transition-all hover:shadow-xl hover:shadow-gray-200/50 bg-white"
                >
                  <div
                    className={`absolute -right-16 -top-16 h-32 w-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      feature.color === "blue"
                        ? "bg-blue-50"
                        : feature.color === "indigo"
                        ? "bg-indigo-50"
                        : feature.color === "violet"
                        ? "bg-violet-50"
                        : feature.color === "emerald"
                        ? "bg-emerald-50"
                        : feature.color === "amber"
                        ? "bg-amber-50"
                        : "bg-rose-50"
                    }`}
                  />
                  <div className="relative space-y-3">
                    <div
                      className={`mb-4 w-12 h-12 rounded-xl flex items-center justify-center ${
                        feature.color === "blue"
                          ? "bg-blue-50"
                          : feature.color === "indigo"
                          ? "bg-indigo-50"
                          : feature.color === "violet"
                          ? "bg-violet-50"
                          : feature.color === "emerald"
                          ? "bg-emerald-50"
                          : feature.color === "amber"
                          ? "bg-amber-50"
                          : "bg-rose-50"
                      }`}
                    >
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* How It Works Section */}
        <section
          id="how-it-works"
          className="w-full py-20 md:py-28 bg-gray-50/50"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-6xl mx-auto px-4"
          >
            <div className="text-center space-y-4 mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-4 py-1.5 text-sm text-blue-700 font-medium"
              >
                How It Works
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-3xl font-bold tracking-tight sm:text-4xl text-gray-900"
              >
                Up and running in minutes
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mx-auto max-w-2xl text-gray-500 text-lg"
              >
                Three simple steps to transform how your team works together
              </motion.p>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-8 md:grid-cols-3"
            >
              {[
                {
                  step: "01",
                  title: "Create a Project",
                  description:
                    "Sign up for free and create your first project in seconds. Give it a name, add a description, and you're ready to go.",
                  icon: <FolderKanban className="h-6 w-6 text-blue-600" />,
                },
                {
                  step: "02",
                  title: "Add Your Team",
                  description:
                    "Invite team members by email. Assign roles like admin, member, or viewer to control access and permissions.",
                  icon: <Users className="h-6 w-6 text-indigo-600" />,
                },
                {
                  step: "03",
                  title: "Track & Deliver",
                  description:
                    "Create tasks, set deadlines, track progress in real-time, and celebrate when you ship on time.",
                  icon: <Target className="h-6 w-6 text-emerald-600" />,
                },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  variants={itemFadeIn}
                  className="relative"
                >
                  <div className="rounded-2xl border border-gray-100 bg-white p-8 space-y-4 h-full hover:shadow-lg hover:shadow-gray-200/50 transition-shadow">
                    <div className="flex items-center gap-4">
                      <span className="text-4xl font-bold text-gray-100">
                        {step.step}
                      </span>
                      <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center">
                        {step.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  {/* Connecting line */}
                  {index < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 border-t-2 border-dashed border-gray-200" />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Bento Grid Showcase */}
        <section className="w-full py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-6xl mx-auto px-4"
          >
            <div className="text-center space-y-4 mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-4 py-1.5 text-sm text-blue-700 font-medium"
              >
                Built for Teams
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-3xl font-bold tracking-tight sm:text-4xl text-gray-900"
              >
                A workspace your team will love
              </motion.h2>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-4 md:grid-cols-4 md:grid-rows-2"
            >
              {/* Large card */}
              <motion.div
                variants={itemFadeIn}
                whileHover={{ scale: 1.02 }}
                className="md:col-span-2 md:row-span-2 rounded-2xl border border-gray-100 bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white flex flex-col justify-between min-h-[360px]"
              >
                <div>
                  <Layers className="h-8 w-8 mb-4 text-blue-200" />
                  <h3 className="text-2xl font-bold mb-2">
                    Real-Time Collaboration
                  </h3>
                  <p className="text-blue-100 text-sm leading-relaxed max-w-sm">
                    See updates from your team instantly. Task statuses,
                    comments, and progress sync in real-time across all devices.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2">
                  <Link
                    to="/register"
                    className="inline-flex items-center text-sm font-medium text-white hover:underline"
                  >
                    Try it free
                    <ArrowUpRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </motion.div>

              {/* Small cards */}
              <motion.div
                variants={itemFadeIn}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-gray-100 bg-white p-6 flex flex-col justify-between min-h-[170px]"
              >
                <BarChart3 className="h-6 w-6 text-emerald-600 mb-3" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Visual Progress
                  </h4>
                  <p className="text-xs text-gray-400">
                    Beautiful charts showing project completion at a glance
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={itemFadeIn}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-gray-100 bg-white p-6 flex flex-col justify-between min-h-[170px]"
              >
                <Shield className="h-6 w-6 text-amber-600 mb-3" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Secure by Default
                  </h4>
                  <p className="text-xs text-gray-400">
                    JWT authentication, role-based access, encrypted data
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={itemFadeIn}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-900 to-gray-800 p-6 text-white flex flex-col justify-between min-h-[170px]"
              >
                <Clock className="h-6 w-6 text-gray-400 mb-3" />
                <div>
                  <h4 className="font-semibold mb-1">Smart Deadlines</h4>
                  <p className="text-xs text-gray-400">
                    Automatic reminders so nothing slips through the cracks
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={itemFadeIn}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-gray-100 bg-white p-6 flex flex-col justify-between min-h-[170px]"
              >
                <Users className="h-6 w-6 text-violet-600 mb-3" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Team Roles
                  </h4>
                  <p className="text-xs text-gray-400">
                    Admin, member, viewer — fine-grained control over access
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* Testimonials */}
        <section
          id="testimonials"
          className="w-full py-20 md:py-28 bg-gray-50/50"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-6xl mx-auto px-4"
          >
            <div className="text-center space-y-4 mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-4 py-1.5 text-sm text-blue-700 font-medium"
              >
                Testimonials
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-3xl font-bold tracking-tight sm:text-4xl text-gray-900"
              >
                Loved by teams everywhere
              </motion.h2>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {[
                {
                  quote:
                    "This tool completely transformed how our team handles projects. We shipped 3x faster in the first month.",
                  author: "Sarah Johnson",
                  role: "Engineering Lead",
                  company: "TechStart",
                },
                {
                  quote:
                    "The simplicity is its superpower. No bloat, no steep learning curve — just clean project management.",
                  author: "Michael Chen",
                  role: "Product Manager",
                  company: "GrowthCo",
                },
                {
                  quote:
                    "Role-based access and real-time updates make it perfect for managing client projects securely.",
                  author: "Emma Rodriguez",
                  role: "Agency Director",
                  company: "PixelCraft",
                },
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  variants={itemFadeIn}
                  whileHover={{ y: -6 }}
                  className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-6 hover:shadow-lg hover:shadow-gray-200/50 transition-all"
                >
                  <div>
                    <div className="flex gap-0.5 text-amber-400 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-current"
                        />
                      ))}
                    </div>
                    <blockquote className="text-gray-700 text-sm leading-relaxed">
                      "{testimonial.quote}"
                    </blockquote>
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-200 to-indigo-200 flex items-center justify-center text-sm font-semibold text-blue-700">
                      {testimonial.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {testimonial.author}
                      </p>
                      <p className="text-xs text-gray-400">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="w-full py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-5xl mx-auto px-4"
          >
            <div className="text-center space-y-4 mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-4 py-1.5 text-sm text-blue-700 font-medium"
              >
                Pricing
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-3xl font-bold tracking-tight sm:text-4xl text-gray-900"
              >
                Simple, transparent pricing
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mx-auto max-w-2xl text-gray-500 text-lg"
              >
                Start for free. Upgrade when you're ready.
              </motion.p>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-6 md:grid-cols-3"
            >
              {[
                {
                  name: "Free",
                  price: "$0",
                  period: "forever",
                  description: "Perfect for personal projects",
                  features: [
                    "Up to 3 projects",
                    "5 team members",
                    "Basic task management",
                    "Email support",
                  ],
                  cta: "Get Started",
                  highlighted: false,
                },
                {
                  name: "Pro",
                  price: "$12",
                  period: "/month",
                  description: "For growing teams",
                  features: [
                    "Unlimited projects",
                    "Unlimited members",
                    "Advanced analytics",
                    "Priority support",
                    "Custom roles",
                    "API access",
                  ],
                  cta: "Start Free Trial",
                  highlighted: true,
                },
                {
                  name: "Enterprise",
                  price: "Custom",
                  period: "",
                  description: "For large organizations",
                  features: [
                    "Everything in Pro",
                    "SSO / SAML",
                    "Dedicated support",
                    "SLA guarantee",
                    "Custom integrations",
                    "On-premise option",
                  ],
                  cta: "Contact Sales",
                  highlighted: false,
                },
              ].map((plan, index) => (
                <motion.div
                  key={index}
                  variants={itemFadeIn}
                  whileHover={{ y: -8 }}
                  className={`rounded-2xl border p-8 flex flex-col transition-all ${
                    plan.highlighted
                      ? "border-blue-200 bg-blue-50/30 shadow-xl shadow-blue-100/50 ring-1 ring-blue-100 relative"
                      : "border-gray-100 bg-white hover:shadow-lg hover:shadow-gray-200/50"
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Most Popular
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {plan.name}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-gray-900">
                        {plan.price}
                      </span>
                      <span className="text-gray-400 text-sm">
                        {plan.period}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mt-1">
                      {plan.description}
                    </p>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <CheckCircle2 className="h-4 w-4 text-blue-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/register"
                    className={`block text-center py-2.5 rounded-xl text-sm font-medium transition ${
                      plan.highlighted
                        ? "bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-sm shadow-blue-500/25 hover:brightness-110"
                        : "border border-gray-200 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 p-12 md:p-16 text-center text-white relative overflow-hidden"
            >
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                  Ready to manage projects like a pro?
                </h2>
                <p className="max-w-xl mx-auto text-blue-100 text-lg">
                  Join thousands of teams already using Project Manager to
                  ship faster and collaborate better.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    to="/register"
                    className="inline-flex h-12 items-center justify-center px-8 text-sm font-medium bg-white text-blue-700 rounded-xl hover:bg-blue-50 transition shadow-lg group"
                  >
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex h-12 items-center justify-center px-8 text-sm font-medium text-white border border-white/30 rounded-xl hover:bg-white/10 transition"
                  >
                    Sign In
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-gray-100 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                <FolderKanban className="h-5 w-5 text-white" />
              </div>
              <span className="font-semibold text-lg text-gray-800">
                Project Manager
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              The simplest way to manage projects, track tasks, and
              collaborate with your team.
            </p>
            <div className="flex space-x-3">
              {[
                { icon: <Twitter className="h-4 w-4" />, label: "Twitter" },
                { icon: <Github className="h-4 w-4" />, label: "GitHub" },
                {
                  icon: <Linkedin className="h-4 w-4" />,
                  label: "LinkedIn",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:border-gray-300 transition-colors"
                >
                  {social.icon}
                  <span className="sr-only">{social.label}</span>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">
              Product
            </h4>
            <nav className="flex flex-col space-y-2.5 text-sm">
              <a
                href="#features"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                Pricing
              </a>
              <a
                href="#how-it-works"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                How It Works
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                Changelog
              </a>
            </nav>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">
              Company
            </h4>
            <nav className="flex flex-col space-y-2.5 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                About
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                Blog
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                Careers
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">
              Legal
            </h4>
            <nav className="flex flex-col space-y-2.5 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                Cookie Policy
              </a>
            </nav>
          </div>
        </div>
        <div className="border-t border-gray-100">
          <div className="max-w-6xl mx-auto flex items-center justify-center py-6 px-4">
            <p className="text-xs text-gray-400">
              &copy; {new Date().getFullYear()} Project Manager. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
