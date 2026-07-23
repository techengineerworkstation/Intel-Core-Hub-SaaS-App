import { motion } from 'framer-motion'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Footer } from '../components/layout/Footer'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const pressReleases = [
  {
    date: 'January 12, 2026',
    title: 'IntelCore Raises $25M Series B to Expand Enterprise AI Platform',
    excerpt: 'Funding led by TechVentures Capital will accelerate product development, expand the engineering team, and support international growth across North America and Europe.',
  },
  {
    date: 'December 5, 2025',
    title: 'IntelCore Launches Real-Time Employee Performance Dashboard',
    excerpt: 'New feature provides organizations with actionable insights into team productivity, goal tracking, and performance benchmarking powered by AI analytics.',
  },
  {
    date: 'October 20, 2025',
    title: 'IntelCore Partners with Google for Maps Visibility Optimization',
    excerpt: 'Strategic partnership enables businesses to leverage Google Business Profile data for enhanced local search visibility and customer engagement.',
  },
  {
    date: 'August 15, 2025',
    title: 'IntelCore Surpasses 1,000 Enterprise Customers',
    excerpt: 'Milestone reflects growing demand for integrated enterprise intelligence platforms that combine AI, CRM, marketing automation, and security.',
  },
  {
    date: 'June 1, 2025',
    title: 'IntelCore Introduces WhatsApp & Telegram Marketing Automation',
    excerpt: 'New marketing channels allow businesses to automate customer engagement across the world\'s most popular messaging platforms.',
  },
]

const mediaAssets = [
  { label: 'Logo Pack', description: 'High-resolution logos in SVG, PNG, and PDF formats' },
  { label: 'Brand Guidelines', description: 'Color palette, typography, and usage rules' },
  { label: 'Screenshots', description: 'Product screenshots and feature highlights' },
  { label: 'Executive Photos', description: 'Leadership team headshots and bios' },
]

export const Press = () => {
  return (
    <div className="min-h-screen bg-white">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div variants={item} className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-metallic-600 hover:text-primary-600 mb-8">
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-metallic-900 mb-4">Press & Media</h1>
          <p className="text-xl text-metallic-600 max-w-2xl">
            Latest news, press releases, and media resources for IntelCore Enterprise Intelligence.
          </p>
        </motion.div>

        {/* Press Releases */}
        <motion.div variants={item} className="mb-16">
          <h2 className="text-2xl font-bold text-metallic-900 mb-6">Press Releases</h2>
          <div className="space-y-6">
            {pressReleases.map((release, index) => (
              <motion.div key={index} variants={item}>
                <Card className="hover:shadow-metallic-lg transition-shadow">
                  <div className="p-6">
                    <p className="text-sm text-primary-600 font-medium mb-2">{release.date}</p>
                    <h3 className="text-lg font-bold text-metallic-900 mb-2">{release.title}</h3>
                    <p className="text-metallic-600">{release.excerpt}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Media Kit */}
        <motion.div variants={item} className="mb-16">
          <h2 className="text-2xl font-bold text-metallic-900 mb-6">Media Kit</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mediaAssets.map((asset, index) => (
              <Card key={index} className="hover:shadow-metallic-lg transition-shadow cursor-pointer">
                <div className="p-5 text-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <span className="text-primary-600 font-bold text-lg">IC</span>
                  </div>
                  <h3 className="font-semibold text-metallic-900 mb-1">{asset.label}</h3>
                  <p className="text-sm text-metallic-500">{asset.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Contact */}
        <motion.div variants={item}>
          <Card className="bg-metallic-50">
            <div className="p-8 text-center">
              <h3 className="text-xl font-bold text-metallic-900 mb-2">Media Inquiries</h3>
              <p className="text-metallic-600 mb-4">
                For press inquiries, interview requests, or media kit access, contact our communications team.
              </p>
              <a href="mailto:press@intelcorehub.sbs" className="text-primary-600 font-medium hover:underline">
                press@intelcorehub.sbs
              </a>
            </div>
          </Card>
        </motion.div>
      </motion.div>
      <Footer />
    </div>
  )
}

export default Press
