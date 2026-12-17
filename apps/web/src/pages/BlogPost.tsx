import { motion } from 'framer-motion'
import { ArrowLeftIcon, CalendarIcon, UserIcon, ClockIcon, TagIcon } from '@heroicons/react/24/outline'
import { Link, useParams } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Footer } from '../components/layout/Footer'
import { getPost } from '../lib/blogPosts'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

export const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPost(slug) : undefined

  if (!post) {
    return (
      <div className="min-h-screen bg-white">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <motion.div variants={item}>
            <Link to="/blog" className="inline-flex items-center gap-2 text-metallic-600 hover:text-primary-600 mb-8">
              <ArrowLeftIcon className="w-5 h-5" />
              Back to Blog
            </Link>
            <Card className="text-center">
              <div className="p-8">
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <TagIcon className="w-7 h-7 text-primary-600" />
                </div>
                <h1 className="text-2xl font-bold text-metallic-900 mb-2">Article Not Found</h1>
                <p className="text-metallic-600 mb-6 max-w-md mx-auto">
                  The article you are looking for does not exist or may have been moved.
                  Browse the full list of posts to find what you need.
                </p>
                <Link
                  to="/blog"
                  className="inline-flex items-center justify-center font-semibold rounded-xl px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 shadow-metallic hover:shadow-metallic-lg hover:-translate-y-0.5 transition-all duration-300"
                >
                  Browse All Articles
                </Link>
              </div>
            </Card>
          </motion.div>
        </motion.div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <motion.div variants={item} className="mb-10">
          <Link to="/blog" className="inline-flex items-center gap-2 text-metallic-600 hover:text-primary-600 mb-8">
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Blog
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2.5 py-0.5 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
              {post.category}
            </span>
            <span className="text-metallic-400 text-xs">{post.readTime}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-metallic-900 mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-metallic-500 pb-8 border-b border-metallic-100">
            <div className="flex items-center gap-1.5">
              <UserIcon className="w-4 h-4" />
              {post.author}
            </div>
            <div className="flex items-center gap-1.5">
              <CalendarIcon className="w-4 h-4" />
              {post.date}
            </div>
            <div className="flex items-center gap-1.5">
              <ClockIcon className="w-4 h-4" />
              {post.readTime}
            </div>
          </div>
        </motion.div>

        <motion.div variants={item} className="pb-4">
          <p className="text-lg text-metallic-600 leading-relaxed border-l-4 border-primary-200 pl-4 mb-10">
            {post.excerpt}
          </p>

          {post.body.map((section, index) => (
            <section key={index} className="mb-10">
              {section.heading && (
                <h2 className="text-2xl font-bold text-metallic-900 mb-4">{section.heading}</h2>
              )}
              {section.paragraphs.map((paragraph, pIndex) => (
                <p key={pIndex} className="text-metallic-600 leading-relaxed mb-4">
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="list-disc list-inside space-y-2 text-metallic-600 mb-4">
                  {section.list.map((entry, lIndex) => (
                    <li key={lIndex}>{entry}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="pt-8 border-t border-metallic-100">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-metallic-600 hover:text-primary-600 font-medium"
            >
              <ArrowLeftIcon className="w-5 h-5" />
              Back to all articles
            </Link>
          </div>
        </motion.div>
      </motion.div>
      <Footer />
    </div>
  )
}

export default BlogPost
