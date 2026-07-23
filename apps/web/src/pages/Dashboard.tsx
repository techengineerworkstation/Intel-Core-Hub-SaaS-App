import { motion } from 'framer-motion'
import {
  ArrowUpIcon,
  ArrowDownIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { useAppStore } from '../store/useAppStore'
import { clsx } from 'clsx'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const defaultKPIs = [
  {
    id: '1',
    name: 'Total Revenue',
    value: 284500,
    target: 300000,
    unit: 'USD',
    category: 'financial',
    trend: 'up' as const,
    change: 12.5,
  },
  {
    id: '2',
    name: 'Active Customers',
    value: 1842,
    target: 2000,
    unit: 'count',
    category: 'customer',
    trend: 'up' as const,
    change: 8.2,
  },
  {
    id: '3',
    name: 'Conversion Rate',
    value: 3.8,
    target: 4.0,
    unit: '%',
    category: 'marketing',
    trend: 'down' as const,
    change: -0.5,
  },
  {
    id: '4',
    name: 'Customer Satisfaction',
    value: 92,
    target: 95,
    unit: 'score',
    category: 'experience',
    trend: 'up' as const,
    change: 4.1,
  },
]

const recentActivity = [
  { id: 1, action: 'New lead captured', time: '2 min ago', type: 'lead' },
  { id: 2, action: 'Campaign "Q4 Push" completed', time: '1 hour ago', type: 'campaign' },
  { id: 3, action: 'Vulnerability scan completed', time: '3 hours ago', type: 'security' },
  { id: 4, action: 'Website traffic increased by 15%', time: '5 hours ago', type: 'analytics' },
  { id: 5, action: 'New review on Google Maps', time: '1 day ago', type: 'review' },
]

const insights = [
  {
    id: 1,
    title: 'Revenue Growth Opportunity',
    description: 'Based on current trends, focusing on enterprise clients could increase revenue by 25%.',
    type: 'opportunity',
    priority: 'high',
  },
  {
    id: 2,
    title: 'Cost Optimization Alert',
    description: 'Marketing spend on underperforming channels detected. Consider reallocating budget.',
    type: 'alert',
    priority: 'medium',
  },
  {
    id: 3,
    title: 'Customer Retention Risk',
    description: '3 enterprise clients show churn indicators. Immediate outreach recommended.',
    type: 'risk',
    priority: 'high',
  },
]

export const Dashboard = () => {
  const { user, kpiMetrics } = useAppStore()

  const kpis = kpiMetrics.length > 0 ? kpiMetrics : defaultKPIs

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Welcome Header */}
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold text-metallic-900">
          Welcome back, {user?.full_name?.split(' ')[0] || 'there'}
        </h1>
        <p className="text-metallic-500 mt-1">
          Here's what's happening with your business today.
        </p>
      </motion.div>

      {/* Business Health Score */}
      <motion.div variants={item}>
        <Card className="bg-gradient-to-r from-primary-500 to-primary-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-100 text-sm font-medium">Business Health Score</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-bold">78</span>
                <span className="text-primary-200">/ 100</span>
              </div>
              <p className="text-primary-200 mt-2 text-sm">
                Your business is performing well with room for optimization
              </p>
            </div>
            <div className="w-24 h-24 relative">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="white"
                  strokeWidth="8"
                  strokeDasharray="283"
                  strokeDashoffset={283 - (283 * 78) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* KPI Cards */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {(kpis as any[]).map((kpi) => (
          <Card key={kpi.id} hover>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-metallic-500 text-sm font-medium">{kpi.name}</p>
                <p className="text-2xl font-bold text-metallic-900 mt-1">
                  {kpi.unit === 'USD'
                    ? `$${kpi.value.toLocaleString()}`
                    : kpi.unit === '%'
                    ? `${kpi.value}%`
                    : kpi.value.toLocaleString()}
                </p>
              </div>
              <div
                className={clsx(
                  'p-2 rounded-lg',
                  kpi.trend === 'up' ? 'bg-success-50' : 'bg-error-50'
                )}
              >
                {kpi.trend === 'up' ? (
                  <ArrowUpIcon className="w-5 h-5 text-success-500" />
                ) : (
                  <ArrowDownIcon className="w-5 h-5 text-error-500" />
                )}
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Badge
                variant={kpi.trend === 'up' ? 'success' : 'error'}
                dot
              >
                {kpi.change > 0 ? '+' : ''}{kpi.change}%
              </Badge>
              <span className="text-xs text-metallic-400">vs last month</span>
            </div>
            {/* Progress bar */}
            <div className="mt-3">
              <div className="h-1.5 bg-metallic-100 rounded-full overflow-hidden">
                <div
                  className={clsx(
                    'h-full rounded-full transition-all duration-500',
                    kpi.trend === 'up' ? 'bg-success-500' : 'bg-error-500'
                  )}
                  style={{ width: `${Math.min((kpi.value / (kpi.target || kpi.value)) * 100, 100)}%` }}
                />
              </div>
              <p className="text-xs text-metallic-400 mt-1">
                Target: {kpi.unit === 'USD' ? `$${kpi.target?.toLocaleString()}` : kpi.target}
              </p>
            </div>
          </Card>
        ))}
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart Placeholder */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-metallic-900">Revenue Overview</h3>
              <Badge variant="primary">Last 12 months</Badge>
            </div>
            <div className="h-64 flex items-end justify-between gap-2">
              {[65, 45, 75, 55, 80, 60, 70, 85, 65, 90, 75, 95].map((height, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: index * 0.05, duration: 0.5 }}
                    className="w-full bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-lg"
                  />
                  <span className="text-xs text-metallic-400">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index]}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Insights */}
        <motion.div variants={item}>
          <Card className="h-full">
            <h3 className="text-lg font-semibold text-metallic-900 mb-4">AI Insights</h3>
            <div className="space-y-3">
              {insights.map((insight) => (
                <div
                  key={insight.id}
                  className="p-3 rounded-xl bg-metallic-50 hover:bg-primary-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={clsx(
                        'w-2 h-2 rounded-full mt-2',
                        insight.type === 'opportunity' && 'bg-success-500',
                        insight.type === 'alert' && 'bg-warning-500',
                        insight.type === 'risk' && 'bg-error-500'
                      )}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-metallic-900">{insight.title}</p>
                      <p className="text-xs text-metallic-500 mt-1">{insight.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div variants={item}>
        <Card>
          <h3 className="text-lg font-semibold text-metallic-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-metallic-50 transition-colors"
              >
                <div
                  className={clsx(
                    'w-10 h-10 rounded-full flex items-center justify-center',
                    activity.type === 'lead' && 'bg-primary-100',
                    activity.type === 'campaign' && 'bg-success-100',
                    activity.type === 'security' && 'bg-warning-100',
                    activity.type === 'analytics' && 'bg-info-100',
                    activity.type === 'review' && 'bg-primary-100'
                  )}
                >
                  {activity.type === 'lead' && <UserGroupIcon className="w-5 h-5 text-primary-600" />}
                  {activity.type === 'campaign' && <ChartBarIcon className="w-5 h-5 text-success-600" />}
                  {activity.type === 'security' && <ArrowTrendingUpIcon className="w-5 h-5 text-warning-600" />}
                  {activity.type === 'analytics' && <ChartBarIcon className="w-5 h-5 text-info-600" />}
                  {activity.type === 'review' && <CurrencyDollarIcon className="w-5 h-5 text-primary-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-metallic-900">{activity.action}</p>
                  <p className="text-xs text-metallic-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}
