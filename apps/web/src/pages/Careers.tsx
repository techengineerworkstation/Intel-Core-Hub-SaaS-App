import { motion } from 'framer-motion'
import { ArrowLeftIcon, MapPinIcon, ClockIcon, BriefcaseIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Footer } from '../components/layout/Footer'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const openings = [
  {
    title: 'Senior Full-Stack Engineer',
    department: 'Engineering',
    location: 'Remote / Tech City, TC',
    type: 'Full-time',
    description: 'Build and scale our core platform using React, Node.js, and cloud infrastructure. Work on real-time features, AI integrations, and enterprise-grade systems.',
  },
  {
    title: 'AI/ML Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'Design and train machine learning models for our AI Assistant, predictive analytics, and natural language processing features.',
  },
  {
    title: 'Product Designer',
    department: 'Design',
    location: 'Remote / Tech City, TC',
    type: 'Full-time',
    description: 'Craft intuitive user experiences for our enterprise platform. Work closely with engineering and product to deliver polished, accessible interfaces.',
  },
  {
    title: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'Manage and optimize our cloud infrastructure, CI/CD pipelines, and monitoring systems. Ensure 99.9% uptime for enterprise customers.',
  },
  {
    title: 'Marketing Manager',
    department: 'Marketing',
    location: 'Tech City, TC',
    type: 'Full-time',
    description: 'Lead our go-to-market strategy, manage campaigns across channels, and drive customer acquisition for our SaaS platform.',
  },
  {
    title: 'Customer Success Specialist',
    department: 'Customer Success',
    location: 'Tech City, TC',
    type: 'Full-time',
    description: 'Onboard enterprise customers, provide ongoing support, and ensure clients achieve maximum value from our platform.',
  },
]

const benefits = [
  'Competitive salary and equity',
  'Health, dental, and vision insurance',
  'Unlimited PTO',
  'Remote-first culture',
  'Annual learning budget',
  'Team retreats and events',
]

export const Careers = () => {
  return (
    <div className="min-h-screen bg-white">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div variants={item} className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-metallic-600 hover:text-primary-600 mb-8">
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-metallic-900 mb-4">Careers</h1>
          <p className="text-xl text-metallic-600 max-w-2xl">
            Join our team and help build the future of enterprise intelligence. We're always looking for talented people.
          </p>
        </motion.div>

        {/* Benefits */}
        <motion.div variants={item} className="mb-16">
          <h2 className="text-2xl font-bold text-metallic-900 mb-6">Why IntelCore?</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-2 text-metallic-700">
                <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0" />
                {benefit}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Openings */}
        <motion.div variants={item}>
          <h2 className="text-2xl font-bold text-metallic-900 mb-6">Open Positions</h2>
          <div className="space-y-4">
            {openings.map((job, index) => (
              <motion.div key={index} variants={item}>
                <Card className="hover:shadow-metallic-lg transition-shadow">
                  <div className="p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-metallic-900">{job.title}</h3>
                      <p className="text-metallic-600 text-sm mt-1">{job.description}</p>
                      <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-metallic-500">
                        <span className="flex items-center gap-1"><BriefcaseIcon className="w-4 h-4" />{job.department}</span>
                        <span className="flex items-center gap-1"><MapPinIcon className="w-4 h-4" />{job.location}</span>
                        <span className="flex items-center gap-1"><ClockIcon className="w-4 h-4" />{job.type}</span>
                      </div>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => window.open('mailto:careers@intelcorehub.sbs?subject=Application: ' + job.title, '_blank')}>
                      Apply Now
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
      <Footer />
    </div>
  )
}

export default Careers
