import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpIcon,
  ArrowDownIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
  SparklesIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { useAppStore } from '../store/useAppStore'
import { generateInsights, type InsightData } from '../lib/groq'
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

const defaultKPIs = [
  {
    id: '1',
    name: 'Total Revenue',
    value: 42800,
    target: 50000,
    unit: 'USD',
    category: 'financial',
    trend: 'up' as const,
    change: 12.5,
  },
  {
    id: '2',
    name: 'Active Customers',
    value: 324,
    target: 400,
    unit: 'count',
    category: 'customer',
    trend: 'up' as const,
    change: 8.2,
  },
  {
    id: '3',
    name: 'Conversion Rate',
    value: 2.4,
    target: 3.5,
    unit: '%',
    category: 'marketing',
    trend: 'down' as const,
    change: -0.3,
  },
  {
    id: '4',
    name: 'Customer Satisfaction',
    value: 88,
    target: 95,
    unit: 'score',
    category: 'experience',
    trend: 'up' as const,
    change: 3.1,
  },
]

const recentActivity = [
  { id: 1, action: 'New lead captured from landing page', time: '2 min ago', type: 'lead' },
  { id: 2, action: 'Campaign "Q4 Push" completed — 89% open rate', time: '1 hour ago', type: 'campaign' },
  { id: 3, action: 'Vulnerability scan completed for api.example.com', time: '3 hours ago', type: 'security' },
  { id: 4, action: 'Website traffic increased by 15% this week', time: '5 hours ago', type: 'analytics' },
  { id: 5, action: 'New 5-star review on Google Maps', time: '1 day ago', type: 'review' },
]

const defaultInsights: InsightData[] = [
  {
    title: 'Revenue Growth Opportunity',
    description: 'Based on current trends, focusing on enterprise clients could increase revenue by 25%.',
    severity: 'info',
  },
  {
    title: 'Cost Optimization Alert',
    description: 'Marketing spend on underperforming channels detected. Consider reallocating budget.',
    severity: 'warning',
  },
  {
    title: 'Customer Retention Risk',
    description: '3 enterprise clients show churn indicators. Immediate outreach recommended.',
    severity: 'positive',
  },
]

const revenueData = [
  { month: 'Jan', value: 18500 },
  { month: 'Feb', value: 22300 },
  { month: 'Mar', value: 19800 },
  { month: 'Apr', value: 24100 },
  { month: 'May', value: 21600 },
  { month: 'Jun', value: 26800 },
  { month: 'Jul', value: 23400 },
  { month: 'Aug', value: 28900 },
  { month: 'Sep', value: 25200 },
  { month: 'Oct', value: 31200 },
  { month: 'Nov', value: 28400 },
  { month: 'Dec', value: 42800 },
]

const maxRevenue = Math.max(...revenueData.map((d) => d.value))

export const Dashboard = () => {
  const { user, kpiMetrics } = useAppStore()
  const [insights, setInsights] = useState<InsightData[]>(defaultInsights)
  const [insightsLoading, setInsightsLoading] = useState(false)
  const [healthScore] = useState(74)

  const kpis = kpiMetrics.length > 0 ? kpiMetrics : defaultKPIs

  const fetchInsights = useCallback(async () => {
    setInsightsLoading(true)
    try {
      const context = `Revenue: $${kpis[0].value.toLocaleString()} (target: $${kpis[0].target?.toLocaleString()}), Customers: ${kpis[1].value}, Conversion: ${kpis[2].value}%, Satisfaction: ${kpis[3].value}/100`
      const result = await generateInsights(context)
      setInsights(result)
    } catch {
      // keep defaults
    } finally {
      setInsightsLoading(false)
    }
  }, [kpis])

  useEffect(() => {
    fetchInsights()
  }, [fetchInsights])

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Welcome Header */}
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold text-metallic-900">
          Welcome back, {user?.full_name?.split(' ')[0] || 'there'}
        </h1>
        <p className="text-metallic-500 mt-1">Here's what's happening with your business today.</p>
      </motion.div>

      {/* Business Health Score */}
      <motion.div variants={item}>
        <Card className="bg-gradient-to-r from-primary-500 to-primary-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-100 text-sm font-medium">Business Health Score</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-bold">{healthScore}</span>
                <span className="text-primary-200">/ 100</span>
              </div>
              <p className="text-primary-200 mt-2 text-sm">
                Your business is performing well — focus on conversion optimization
              </p>
            </div>
            <div className="w-24 h-24 relative">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="white"
                  strokeWidth="8"
                  strokeDasharray="283"
                  strokeDashoffset={283 - (283 * healthScore) / 100}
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
              <div className={clsx('p-2 rounded-lg', kpi.trend === 'up' ? 'bg-success-50' : 'bg-error-50')}>
                {kpi.trend === 'up' ? (
                  <ArrowUpIcon className="w-5 h-5 text-success-500" />
                ) : (
                  <ArrowDownIcon className="w-5 h-5 text-error-500" />
                )}
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Badge variant={kpi.trend === 'up' ? 'success' : 'error'} dot>
                {kpi.change > 0 ? '+' : ''}
                {kpi.change}%
              </Badge>
              <span className="text-xs text-metallic-400">vs last month</span>
            </div>
            <div className="mt-3">
              <div className="h-1.5 bg-metallic-100 rounded-full overflow-hidden">
                <div
                  className={clsx(
                    'h-full rounded-full transition-all duration-500',
                    kpi.trend === 'up' ? 'bg-success-500' : 'bg-error-500',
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
        {/* Revenue Chart */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-metallic-900">Revenue Overview</h3>
              <Badge variant="primary">Last 12 months</Badge>
            </div>
            <div className="h-64 flex items-end justify-between gap-1">
              {revenueData.map((d, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.value / maxRevenue) * 100}%` }}
                    transition={{ delay: index * 0.04, duration: 0.6, ease: 'easeOut' }}
                    className="w-full bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-lg relative group cursor-pointer"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-metallic-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      ${d.value.toLocaleString()}
                    </div>
                  </motion.div>
                  <span className="text-xs text-metallic-400">{d.month}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* AI Insights */}
        <motion.div variants={item}>
          <Card className="h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-metallic-900 flex items-center gap-2">
                <SparklesIcon className="w-5 h-5 text-primary-500" />
                AI Insights
              </h3>
              <Button variant="ghost" size="sm" onClick={fetchInsights} disabled={insightsLoading}>
                <ArrowPathIcon className={clsx('w-4 h-4', insightsLoading && 'animate-spin')} />
              </Button>
            </div>
            <div className="space-y-3">
              {insights.map((insight, i) => (
                <div key={i} className="p-3 rounded-xl bg-metallic-50 hover:bg-primary-50 transition-colors cursor-pointer">
                  <div className="flex items-start gap-3">
                    <div
                      className={clsx(
                        'w-2 h-2 rounded-full mt-2',
                        insight.severity === 'positive' && 'bg-success-500',
                        insight.severity === 'warning' && 'bg-warning-500',
                        insight.severity === 'info' && 'bg-primary-500',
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
                    activity.type === 'review' && 'bg-primary-100',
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
