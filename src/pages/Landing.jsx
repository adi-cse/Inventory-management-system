import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Package,
  BarChart3,
  Search,
  Moon,
  Shield,
  Zap,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const features = [
  {
    icon: LayoutDashboard,
    title: 'Real-time Dashboard',
    desc: 'Track total products, stock levels, and low stock alerts at a glance.',
  },
  {
    icon: Package,
    title: 'Product Management',
    desc: 'Add, edit, and delete products with full CRUD. Search and filter easily.',
  },
  {
    icon: BarChart3,
    title: 'Data Visualization',
    desc: 'Bar and pie charts for stock by category. Visual insights in seconds.',
  },
  {
    icon: Search,
    title: 'Search & Filter',
    desc: 'Find products by name, category, or supplier. Sort by price or quantity.',
  },
  {
    icon: Moon,
    title: 'Dark Mode',
    desc: 'Toggle between light and dark theme. Your preference is saved.',
  },
  {
    icon: Shield,
    title: 'Local Storage',
    desc: 'All data persists in your browser. No backend, no signup required.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
}

const Landing = () => {
  const navigate = useNavigate()
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white font-bold text-lg">
            IM
          </div>
          <span className="font-semibold text-gray-900 dark:text-white text-lg">
            Inventory
          </span>
        </div>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Toggle theme"
        >
          <Moon className="h-5 w-5" />
        </button>
      </header>

      <main className="pt-24 pb-16 px-4 md:px-8">
        <motion.section
          className="max-w-4xl mx-auto text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
              Inventory Management
              <span className="block text-primary-600 dark:text-primary-400">Made Simple</span>
            </h1>
          </motion.div>
          <motion.p
            className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Manage your products, track stock, and visualize data—all in one place. No signup, no backend.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <button
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-100"
            >
              <Zap className="h-5 w-5" />
              Get Started
            </button>
          </motion.div>
        </motion.section>

        <motion.section
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-12"
            variants={itemVariants}
          >
            Features
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -4 }}
                className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-900/20 w-fit mb-4">
                  <feature.icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.div
          className="max-w-4xl mx-auto mt-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
            Ready to manage your inventory?
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="text-primary-600 dark:text-primary-400 font-semibold hover:underline"
          >
            Go to Dashboard →
          </button>
        </motion.div>
      </main>
    </div>
  )
}

export default Landing
