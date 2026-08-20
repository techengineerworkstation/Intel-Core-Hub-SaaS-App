import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  MapPinIcon,
  StarIcon,
  PhotoIcon,
  PencilIcon,
  PlusIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { clsx } from 'clsx'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.03 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const listings = [
  {
    id: 1,
    name: 'IntelCore HQ',
    address: '123 Business Ave, Tech City, TC 12345',
    phone: '+1 (555) 123-4567',
    website: 'intelcorehub.sbs',
    category: 'Software Company',
    rating: 4.8,
    reviews: 156,
    photos: 24,
    status: 'optimized',
    completeness: 95,
  },
  {
    id: 2,
    name: 'IntelCore Office',
    address: '456 Innovation Blvd, Startup Town, ST 67890',
    phone: '+1 (555) 987-6543',
    website: 'intelcorehub.sbs',
    category: 'Business Intelligence',
    rating: 4.6,
    reviews: 89,
    photos: 18,
    status: 'verified',
    completeness: 78,
  },
]

const recentReviews = [
  {
    id: 1,
    author: 'John D.',
    rating: 5,
    text: 'Excellent AI Assistance Engine Driven analytics platform. Helped us understand our business metrics better.',
    time: '2 days ago',
    replied: true,
  },
  {
    id: 2,
    author: 'Sarah M.',
    rating: 4,
    text: 'Great customer support and the marketing automation features are fantastic.',
    time: '1 week ago',
    replied: false,
  },
  {
    id: 3,
    author: 'Mike R.',
    rating: 5,
    text: 'The vulnerability assessment service saved us from a potential security breach. Highly recommended!',
    time: '2 weeks ago',
    replied: true,
  },
]

const optimizationTips = [
  { id: 1, title: 'Add business hours', completed: true },
  { id: 2, title: 'Upload 10+ photos', completed: true },
  { id: 3, title: 'Respond to all reviews', completed: false },
  { id: 4, title: 'Add products/services', completed: false },
  { id: 5, title: 'Enable messaging', completed: true },
  { id: 6, title: 'Create posts weekly', completed: false },
]

export const GoogleMaps = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const completedTips = optimizationTips.filter((t) => t.completed).length
  const optimizationScore = Math.round((completedTips / optimizationTips.length) * 100)

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-metallic-900">Google Maps Visibility</h1>
          <p className="text-metallic-500 mt-1">
            Optimize your Google Business Profile for maximum local visibility.
          </p>
        </div>
        <Button leftIcon={<PlusIcon className="w-5 h-5" />} onClick={() => setIsAddModalOpen(true)}>
          Add Listing
        </Button>
      </motion.div>

      {/* Overview Stats */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
              <StarIcon className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-metallic-900">4.7</p>
              <p className="text-sm text-metallic-500">Average Rating</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center">
              <MapPinIcon className="w-6 h-6 text-success-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-metallic-900">245</p>
              <p className="text-sm text-metallic-500">Total Reviews</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <PhotoIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-metallic-900">42</p>
              <p className="text-sm text-metallic-500">Photos</p>
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-primary-500 to-primary-600 text-white">
          <p className="text-primary-100 text-sm">Optimization Score</p>
          <p className="text-3xl font-bold mt-1">{optimizationScore}%</p>
          <div className="h-2 bg-primary-400 rounded-full mt-3">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${optimizationScore}%` }}
            />
          </div>
        </Card>
      </motion.div>

      {/* Business Listings */}
      <motion.div variants={item}>
        <Card>
          <h3 className="text-lg font-semibold text-metallic-900 mb-6">Business Listings</h3>
          <div className="space-y-4">
            {listings.map((listing) => (
              <div
                key={listing.id}
                className="flex items-center gap-4 p-4 rounded-xl border border-metallic-200 hover:border-primary-300 transition-colors"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
                  <MapPinIcon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h4 className="font-semibold text-metallic-900">{listing.name}</h4>
                    <Badge
                      variant={listing.status === 'optimized' ? 'success' : 'info'}
                      dot
                    >
                      {listing.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-metallic-500 mt-1">{listing.address}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="flex items-center gap-1 text-metallic-600">
                      <StarIcon className="w-4 h-4 text-yellow-400" />
                      {listing.rating}
                    </span>
                    <span className="text-metallic-500">{listing.reviews} reviews</span>
                    <span className="text-metallic-500">{listing.photos} photos</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-metallic-500">Profile Complete</p>
                  <p className="text-2xl font-bold text-primary-600">{listing.completeness}%</p>
                </div>
                <Button variant="ghost" size="sm">
                  <PencilIcon className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Optimization Tips */}
        <motion.div variants={item}>
          <Card>
            <h3 className="text-lg font-semibold text-metallic-900 mb-4">
              Optimization Checklist
            </h3>
            <div className="space-y-3">
              {optimizationTips.map((tip) => (
                <div
                  key={tip.id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-metallic-50 transition-colors"
                >
                  <div
                    className={clsx(
                      'w-6 h-6 rounded-full flex items-center justify-center',
                      tip.completed ? 'bg-success-100' : 'bg-metallic-100'
                    )}
                  >
                    {tip.completed && <CheckCircleIcon className="w-4 h-4 text-success-500" />}
                  </div>
                  <span
                    className={clsx(
                      'text-sm',
                      tip.completed ? 'text-metallic-400 line-through' : 'text-metallic-700'
                    )}
                  >
                    {tip.title}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Recent Reviews */}
        <motion.div variants={item}>
          <Card>
            <h3 className="text-lg font-semibold text-metallic-900 mb-4">Recent Reviews</h3>
            <div className="space-y-4">
              {recentReviews.map((review) => (
                <div
                  key={review.id}
                  className="p-4 rounded-xl bg-metallic-50 hover:bg-primary-50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-metallic-900">{review.author}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className={clsx(
                              'w-4 h-4',
                              i < review.rating ? 'text-yellow-400' : 'text-metallic-300'
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-metallic-400">{review.time}</span>
                  </div>
                  <p className="text-sm text-metallic-600">{review.text}</p>
                  <div className="mt-2">
                    {review.replied ? (
                      <Badge variant="success" size="sm">Replied</Badge>
                    ) : (
                      <Button variant="ghost" size="sm">
                        Reply
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Add Listing Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Google Business Listing"
      >
        <div className="space-y-4">
          <Input label="Business Name" placeholder="Your Business Name" />
          <Input label="Address" placeholder="123 Main St, City, State 12345" />
          <Input label="Phone Number" type="tel" placeholder="+1 (555) 123-4567" />
          <Input label="Website" placeholder="yourwebsite.com" />
          <Input label="Business Category" placeholder="Software Company" />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button>Add Listing</Button>
          </div>
        </div>
      </Modal>
    </motion.div>
  )
}
