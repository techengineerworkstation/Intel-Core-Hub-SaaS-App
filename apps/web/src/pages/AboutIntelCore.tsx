import { motion } from 'framer-motion'
import { ArrowLeftIcon, RocketLaunchIcon, UsersIcon, LightBulbIcon, ShieldCheckIcon, GlobeAltIcon, TrophyIcon, ChartBarIcon, HeartIcon, SparklesIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Footer } from '../components/layout/Footer'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const values = [
  { icon: LightBulbIcon, title: 'Innovation', desc: 'Continuous innovation drives everything we do. We push boundaries to deliver cutting-edge AI solutions.' },
  { icon: ShieldCheckIcon, title: 'Trust', desc: 'Security and reliability are non-negotiable. We earn trust through transparency and consistent delivery.' },
  { icon: UsersIcon, title: 'Customer Success', desc: 'Your growth is our growth. We measure our success by the tangible results our customers achieve.' },
  { icon: GlobeAltIcon, title: 'Global Impact', desc: 'We build technology that scales globally while respecting local regulations and cultural nuances.' },
]

const team = [
  { name: 'Sarah Chen', role: 'CEO & Co-Founder', bio: 'Former VP Engineering at Fortune 500. 15+ years in enterprise AI.', image: 'SC' },
  { name: 'Marcus Johnson', role: 'CTO & Co-Founder', bio: 'Ex-Google Brain researcher. Published 30+ papers on ML systems.', image: 'MJ' },
  { name: 'Priya Patel', role: 'COO', bio: 'Scaled 3 startups to exit. Expert in go-to-market and operations.', image: 'PP' },
  { name: 'David Kim', role: 'VP Engineering', bio: 'Built platforms at Stripe and Airbnb. Distributed systems expert.', image: 'DK' },
  { name: 'Maria Rodriguez', role: 'VP Product', bio: 'Led product at Salesforce Einstein. AI product strategy leader.', image: 'MR' },
  { name: 'James Wilson', role: 'VP Security', bio: 'Former NSA cyber operations. SOC 2 and compliance expert.', image: 'JW' },
]

const milestones = [
  { year: '2020', title: 'Founded', desc: 'Started with a vision to democratize enterprise AI' },
  { year: '2021', title: 'Seed Round', desc: 'Raised $5M from top VCs to build core platform' },
  { year: '2022', title: 'Product Launch', desc: 'Launched Enterprise Intelligence Platform v1.0' },
  { year: '2023', title: 'Series A', desc: 'Raised $25M, expanded to 9 integrated services' },
  { year: '2024', title: 'Global Expansion', desc: '10,000+ customers across 50+ countries' },
]

export const AboutIntelCore = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh" />
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-8">
              <SparklesIcon className="w-4 h-4" />
              <span>About IntelCore</span>
            </motion.div>
            <motion.h1 variants={item} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-metallic-900 leading-tight mb-6">
              Building the Future of
              <br />
              <span className="text-metallic-gradient">Enterprise Intelligence</span>
            </motion.h1>
            <motion.p variants={item} className="text-lg sm:text-xl text-metallic-600 max-w-3xl mx-auto mb-10 leading-relaxed">
              We're on a mission to democratize enterprise AI, making powerful business intelligence accessible to companies of all sizes.
            </motion.p>
            <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Get in Touch
                <ArrowRightIcon className="w-5 h-5" />
              </Button>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                View Careers
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-metallic-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            <motion.div variants={item} className="text-center">
              <div className="text-4xl font-bold text-primary-600">10,000+</div>
              <div className="text-sm text-metallic-500">Businesses Served</div>
            </motion.div>
            <motion.div variants={item} className="text-center">
              <div className="text-4xl font-bold text-primary-600">50+</div>
              <div className="text-sm text-metallic-500">Countries</div>
            </motion.div>
            <motion.div variants={item} className="text-center">
              <div className="text-4xl font-bold text-primary-600">9</div>
              <div className="text-sm text-metallic-500">Integrated Services</div>
            </motion.div>
            <motion.div variants={item} className="text-center">
              <div className="text-4xl font-bold text-primary-600">99.9%</div>
              <div className="text-sm text-metallic-500">Uptime SLA</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-metallic-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
              <RocketLaunchIcon className="w-4 h-4" />
              <span>Our Mission</span>
            </motion.div>
            <motion.h2 variants={item} className="text-3xl sm:text-4xl font-bold text-metallic-900 mb-6">
              Democratizing Enterprise AI for Every Business
            </motion.h2>
            <motion.p variants={item} className="text-lg text-metallic-600 max-w-3xl mx-auto leading-relaxed">
              We believe that powerful business intelligence shouldn't be reserved for Fortune 500 companies. By combining cutting-edge AI with intuitive design, we're giving every business the tools to understand their data, automate their operations, and accelerate their growth.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-metallic-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-metallic-600 max-w-2xl mx-auto">The principles that guide every decision we make</p>
          </div>
          <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div key={value.title} variants={item} className="p-8 bg-white rounded-2xl shadow-metallic hover:shadow-metallic-lg transition-all duration-300 border border-metallic-100">
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-metallic-900 mb-3">{value.title}</h3>
                <p className="text-metallic-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-metallic-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-metallic-900 mb-4">Our Journey</h2>
            <p className="text-lg text-metallic-600">From a bold idea to a global platform</p>
          </div>
          <motion.div variants={container} initial="hidden" animate="show" className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-metallic-200 -translate-x-1/2" />
            {milestones.map((milestone, index) => (
              <motion.div key={milestone.year} variants={item} className="relative flex mb-16" style={{ flexDirection: index % 2 === 0 ? 'row' : 'row-reverse' }}>
                <div className={`w-1/2 p-8 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                  <div className={`relative ${index % 2 === 0 ? 'inline-block' : 'inline-block'}`}>
                    <div className="absolute top-8 right-0 w-4 h-4 bg-primary-500 rounded-full border-4 border-white" style={{ right: index % 2 === 0 ? '-16px' : 'auto', left: index % 2 === 1 ? '-16px' : 'auto' }} />
                    <div className="bg-white rounded-2xl p-6 shadow-metallic border border-metallic-100">
                      <div className="text-sm font-semibold text-primary-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold text-metallic-900 mb-2">{milestone.title}</h3>
                      <p className="text-metallic-600">{milestone.desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-metallic-900 mb-4">Leadership Team</h2>
            <p className="text-lg text-metallic-600 max-w-2xl mx-auto">Experienced operators and builders from the world's top tech companies</p>
          </div>
          <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div key={member.name} variants={item} className="bg-white rounded-2xl p-6 shadow-metallic hover:shadow-metallic-lg transition-all duration-300 border border-metallic-100">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                  {member.image}
                </div>
                <h3 className="text-xl font-bold text-metallic-900 text-center mb-1">{member.name}</h3>
                <p className="text-primary-600 text-center mb-4 font-medium">{member.role}</p>
                <p className="text-metallic-600 text-center text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-metallic-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-metallic-900 mb-4">Recognition & Certifications</h2>
            <p className="text-lg text-metallic-600 max-w-2xl mx-auto">Industry recognition for our commitment to excellence</p>
          </div>
          <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div variants={item} className="bg-white rounded-2xl p-6 text-center shadow-metallic border border-metallic-100">
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <TrophyIcon className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-metallic-900 mb-2">SOC 2 Type II</h3>
              <p className="text-metallic-600 text-sm">Certified since 2022</p>
            </motion.div>
            <motion.div variants={item} className="bg-white rounded-2xl p-6 text-center shadow-metallic border border-metallic-100">
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <ShieldCheckIcon className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-metallic-900 mb-2">ISO 27001</h3>
              <p className="text-metallic-600 text-sm">Information Security Certified</p>
            </motion.div>
            <motion.div variants={item} className="bg-white rounded-2xl p-6 text-center shadow-metallic border border-metallic-100">
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <GlobeAltIcon className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-metallic-900 mb-2">GDPR Compliant</h3>
              <p className="text-metallic-600 text-sm">Full Data Protection</p>
            </motion.div>
            <motion.div variants={item} className="bg-white rounded-2xl p-6 text-center shadow-metallic border border-metallic-100">
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <ChartBarIcon className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-metallic-900 mb-2">Best AI Platform 2024</h3>
              <p className="text-metallic-600 text-sm">TechCrunch Awards</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-3xl p-12 sm:p-16 text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Join Our Journey?</h2>
            <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
              Whether you're a customer, partner, or future team member, we'd love to connect.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto bg-white text-primary-600 hover:bg-primary-50" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Contact Us
                <ArrowRightIcon className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white/10" onClick={() => window.open('mailto:careers@intelcorehub.sbs', '_blank')}>
                View Open Roles
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

import { ArrowRightIcon } from '@heroicons/react/24/outline'

export default AboutIntelCore