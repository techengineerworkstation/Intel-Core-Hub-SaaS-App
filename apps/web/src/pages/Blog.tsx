import { motion } from 'framer-motion'
import { ArrowLeftIcon, CalendarIcon, UserIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Footer } from '../components/layout/Footer'
import { POSTS } from '../lib/blogPosts'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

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
          {POSTS.map((post) => (
            <motion.div key={post.slug} variants={item} className="h-full">
              <Link to={`/blog/${post.slug}`} className="block h-full cursor-pointer" aria-label={`Read ${post.title}`}>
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
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
      <Footer />
    </div>
  )
}

export default Blog
