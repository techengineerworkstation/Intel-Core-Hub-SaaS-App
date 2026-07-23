import { motion } from 'framer-motion'
import { ArrowLeftIcon, CalendarIcon, UserIcon, TagIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Footer } from '../components/layout/Footer'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const posts = [
  {
    title: 'How AI is Transforming Enterprise Intelligence in 2026',
    excerpt: 'Artificial intelligence is reshaping how businesses analyze data, predict trends, and make decisions. Here\'s how our platform leverages the latest AI breakthroughs.',
    author: 'IntelCore Team',
    date: 'Jan 15, 2026',
    category: 'AI & Machine Learning',
    readTime: '5 min read',
  },
  {
    title: 'Top 5 Security Best Practices for SaaS Platforms',
    excerpt: 'From multi-factor authentication to encryption at rest, learn the essential security measures every SaaS platform should implement.',
    author: 'Security Team',
    date: 'Jan 10, 2026',
    category: 'Security',
    readTime: '4 min read',
  },
  {
    title: 'Introducing Real-Time Google Maps Visibility Tracking',
    excerpt: 'Our new Google Maps integration lets you monitor your business visibility, track customer reviews, and optimize your local SEO strategy.',
    author: 'Product Team',
    date: 'Jan 5, 2026',
    category: 'Product Updates',
    readTime: '3 min read',
  },
  {
    title: 'Employee Performance Metrics: A Complete Guide',
    excerpt: 'Discover how to leverage data-driven employee performance metrics to boost productivity and improve team outcomes.',
    author: 'HR Insights',
    date: 'Dec 28, 2025',
    category: 'Employee Management',
    readTime: '6 min read',
  },
  {
    title: 'WhatsApp & Telegram Marketing Automation Best Practices',
    excerpt: 'Learn how to automate your marketing campaigns across WhatsApp and Telegram to reach customers where they already are.',
    author: 'Marketing Team',
    date: 'Dec 20, 2025',
    category: 'Marketing',
    readTime: '5 min read',
  },
  {
    title: 'Building a Vulnerability Assessment Pipeline',
    excerpt: 'A step-by-step guide to setting up automated security scanning and vulnerability assessment for your web applications.',
    author: 'Security Team',
    date: 'Dec 15, 2025',
    category: 'Security',
    readTime: '7 min read',
  },
]

export const Blog = () => {
  return (
    <div className="min-h-screen bg-white">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div variants={item} className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-metallic-600 hover:text-primary-600 mb-8">
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-metallic-900 mb-4">Blog</h1>
          <p className="text-xl text-metallic-600 max-w-2xl">
            Insights, updates, and guides from the IntelCore team on AI, security, and enterprise technology.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div key={index} variants={item}>
              <Card className="h-full hover:shadow-metallic-lg transition-shadow cursor-pointer">
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-0.5 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">{post.category}</span>
                    <span className="text-metallic-400 text-xs">{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-metallic-900 mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-metallic-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-metallic-500">
                    <div className="flex items-center gap-1">
                      <UserIcon className="w-3.5 h-3.5" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="w-3.5 h-3.5" />
                      {post.date}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
      <Footer />
    </div>
  )
}

export default Blog
