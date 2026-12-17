import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpIcon,
  ArrowDownIcon,
  UserGroupIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
  SparklesIcon,
  ArrowPathIcon,
  InboxIcon,
} from '@heroicons/react/24/outline'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { DataUpload } from '../components/DataUpload'
import { KpiCharts } from '../components/KpiCharts'
import { useAppStore } from '../store/useAppStore'
import { generateInsights, type InsightData } from '../lib/ai'
import { supabase } from '../lib/supabase'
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

const defaultInsights: InsightData[] = [
  {
    title: 'Upload your company data',
    description: 'Connect your data sources and add company information to see your KPIs and business insights here.',
    severity: 'info',
  },
]

export const Dashboard = () => {
  const { user, kpiMetrics, setKpiMetrics } = useAppStore()
  const [insights, setInsightsLocal] = useState<InsightData[]>(defaultInsights)
  const [insightsLoading, setInsightsLoading] = useState(false)
  const [dataSources, setDataSources] = useState<any[]>([])
  const [kpis, setKpis] = useState<any[]>([])
  const [hasData, setHasData] = useState(false)
  const [loading, setLoading] = useState(true)

  const fetchDashboardData = useCallback(async () => {
    if (!user) {
      setLoading(false)
      return
    }
    try {
      setLoading(true)
      // Fetch user's data sources
      const { data: sources } = await supabase
        .from('data_sources')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      // Fetch user's KPI metrics
      const { data: metrics } = await supabase
        .from('kpi_metrics')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      const metricsAny = (metrics || []) as any[]
      const sourcesAny = (sources || []) as any[]
      setDataSources(sourcesAny)
      setKpiMetrics(metricsAny as any)
      setKpis(metricsAny)

      const hasAnyData = (sources && sources.length > 0) || (metrics && metrics.length > 0)
      setHasData(hasAnyData)

      // Generate insights only if there is real data
      if (hasAnyData && metrics && metrics.length > 0) {
        setInsightsLoading(true)
        try {
          const first = metricsAny[0]
          const second = metricsAny[1]
          const third = metricsAny[2]
          const fourth = metricsAny[3]
          const context = `Revenue: ${first?.value ?? 0} (target: ${first?.target ?? 0}), Customers: ${second?.value ?? 0}, Conversion: ${third?.value ?? 0}%, Satisfaction: ${fourth?.value ?? 0}/100`
          const result = await generateInsights(context)
          setInsightsLocal(result)
        } catch {
          // keep defaults
        } finally {
          setInsightsLoading(false)
        }
      }
    } catch (error) {
      console.error('Dashboard data fetch error:', error)
    } finally {
      setLoading(false)
    }
  }, [user, setKpiMetrics])

  const regenerateInsights = async () => {
    setInsightsLoading(true)
    try {
      const context = `User dashboard data for ${user?.email}. Metrics: ${kpis.length} recorded.`
      const result = await generateInsights(context)
      setInsightsLocal(result)
    } catch {
      // keep existing
    } finally {
      setInsightsLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  // Recompute hasData from store
  useEffect(() => {
    setHasData(kpiMetrics.length > 0 || dataSources.length > 0)
    setKpis(kpiMetrics)
  }, [kpiMetrics, dataSources.length])

  const formatCurrency = (value: number | null) => {
    if (value === null || value === undefined) return '—'
    return `₦${value.toLocaleString()}`
  }

  // Time series + row counts recorded by the most recent file import.
  const { timeSeries, dateColumn, rowCount } = useMemo(() => {
    const configured = dataSources
      .map((source) => source?.connection_config || {})
      .filter((config) => Array.isArray(config.timeSeries) && config.timeSeries.length > 0)

    const latest = configured[0]
    return {
      timeSeries: (latest?.timeSeries || []) as any[],
      dateColumn: (latest?.dateColumn as string) || null,
      rowCount: dataSources.reduce(
        (total, source) => total + (source?.connection_config?.rowCount || 0),
        0,
      ),
    }
  }, [dataSources])

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Welcome Header */}
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold text-metallic-900">
          Welcome back, {user?.full_name?.split(' ')[0] || 'there'}
        </h1>
        <p className="text-metallic-500 mt-1">
          Your business figures appear here once you upload your company data to any of the services or fields.
        </p>
      </motion.div>

      {/* Company data upload — available to every paying customer */}
      <motion.div variants={item}>
        <DataUpload onImported={() => void fetchDashboardData()} />
      </motion.div>

      {/* Empty state - no company data uploaded yet */}
      {!hasData && (
        <motion.div variants={item}>
          <Card className="bg-metallic-50 border border-metallic-200">
            <div className="p-8 text-center">
              <InboxIcon className="w-16 h-16 mx-auto text-metallic-300 mb-4" />
              <h3 className="text-lg font-semibold text-metallic-900 mb-2">No company data uploaded yet</h3>
              <p className="text-metallic-600 mb-6 max-w-md mx-auto leading-relaxed">
                Your dashboard figures, revenue, KPIs, and insights are hidden until you upload your company data.
                Connect a data source or add your company information to any IntelCore service to begin seeing real figures here.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button
                  leftIcon={<InboxIcon className="w-4 h-4" />}
                  onClick={() => {
                    const store = useAppStore.getState()
                    store.setActiveServiceType('enterprise_intelligence')
                  }}
                >
                  Connect Data Source
                </Button>
                <Button variant="secondary" onClick={() => {
                  const store = useAppStore.getState()
                  store.setActiveServiceType('web_design')
                }}>
                  Add Company Profile
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Business figures - only shown when data exists */}
      {hasData && (
        <>
          {/* KPI Cards */}
          <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.length > 0 ? (
              kpis.map((kpi) => (
                <Card key={kpi.id} hover>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-metallic-500 text-sm font-medium">{kpi.name}</p>
                      <p className="text-2xl font-bold text-metallic-900 mt-1">
                        {kpi.unit === 'USD' || kpi.unit === 'NGN' || kpi.unit === 'currency'
                          ? formatCurrency(kpi.value)
                          : kpi.unit === '%'
                            ? `${kpi.value}%`
                            : kpi.value.toLocaleString()}
                      </p>
                    </div>
                    <div className={clsx('p-2 rounded-lg', kpi.trend === 'up' ? 'bg-success-50' : 'bg-metallic-100')}>
                      {kpi.trend === 'up' ? (
                        <ArrowUpIcon className="w-5 h-5 text-success-500" />
                      ) : kpi.trend === 'down' ? (
                        <ArrowDownIcon className="w-5 h-5 text-error-500" />
                      ) : (
                        <ChartBarIcon className="w-5 h-5 text-metallic-500" />
                      )}
                    </div>
                  </div>
                  {kpi.target != null && (
                    <div className="mt-3">
                      <div className="h-1.5 bg-metallic-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500 bg-primary-500"
                          style={{ width: `${Math.min((kpi.value / kpi.target) * 100, 100)}%` }}
                        />
                      </div>
                      <p className="text-xs text-metallic-400 mt-1">
                        Target: {formatCurrency(kpi.target)}
                      </p>
                    </div>
                  )}
                </Card>
              ))
            ) : (
              <Card className="col-span-full text-center py-12 text-metallic-500">
                <InboxIcon className="w-12 h-12 mx-auto mb-3 text-metallic-300" />
                <p>No KPI metrics recorded yet. Upload your company data to see figures here.</p>
              </Card>
            )}
          </motion.div>

          {/* Charts & report generated from the uploaded company data */}
          {(kpis.length > 0 || timeSeries.length > 0) && (
            <motion.div variants={item}>
              <KpiCharts
                kpis={kpis}
                timeSeries={timeSeries}
                dateColumn={dateColumn}
                rowCount={rowCount}
              />
            </motion.div>
          )}

          {/* AI Insights */}
          <motion.div variants={item}>
            <Card className="h-full">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-metallic-900 flex items-center gap-2">
                  <SparklesIcon className="w-5 h-5 text-primary-500" />
                  AI Insights
                </h3>
                <Button variant="ghost" size="sm" onClick={regenerateInsights} disabled={insightsLoading}>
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

          {/* Connected Data Sources */}
          <motion.div variants={item}>
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-metallic-900">Connected Data Sources</h3>
              </div>
              {dataSources.length > 0 ? (
                <div className="space-y-3">
                  {dataSources.map((source) => (
                    <div key={source.id} className="flex items-center gap-4 p-3 rounded-xl border border-metallic-100">
                      <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                        <InboxIcon className="w-5 h-5 text-primary-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-metallic-900">{source.name}</p>
                        <p className="text-sm text-metallic-500">{source.type} • {source.status}</p>
                      </div>
                      <Badge variant={source.status === 'connected' ? 'success' : 'info'} dot size="sm">
                        {source.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-metallic-500 text-center py-4">No data sources connected yet.</p>
              )}
            </Card>
          </motion.div>
        </>
      )}
    </motion.div>
  )

}
