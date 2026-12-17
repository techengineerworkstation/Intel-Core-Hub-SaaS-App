import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { Card } from './ui/Card'
import { ChartBarIcon, ArrowTrendingUpIcon } from '@heroicons/react/24/outline'
import { clsx } from 'clsx'
import type { DerivedKpi, TimePoint } from '../lib/dataImport'

interface KpiChartsProps {
  kpis: DerivedKpi[]
  timeSeries: TimePoint[]
  dateColumn: string | null
  rowCount?: number
}

const PRIMARY = '#0c90e9'
const TREND_COLORS: Record<string, string> = {
  up: '#10b981',
  down: '#ef4444',
  stable: '#9ca3af',
}

function formatValue(value: number, unit: string): string {
  if (unit === 'NGN') return `₦${value.toLocaleString()}`
  if (unit === '%') return `${value.toLocaleString()}%`
  return value.toLocaleString()
}

const tooltipStyle = {
  backgroundColor: '#fff',
  border: '1px solid #e5e7eb',
  borderRadius: '12px',
  fontSize: '13px',
  boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
}

export const KpiCharts = ({ kpis, timeSeries, dateColumn, rowCount = 0 }: KpiChartsProps) => {
  const barData = kpis.slice(0, 10).map((kpi) => ({
    name: kpi.name.length > 16 ? `${kpi.name.slice(0, 15)}…` : kpi.name,
    fullName: kpi.name,
    value: kpi.value,
    unit: kpi.unit,
    trend: kpi.trend,
  }))

  // Time-series columns = every numeric key carried on the points.
  const seriesKeys = timeSeries.length
    ? Object.keys(timeSeries[0]).filter((key) => key !== 'label')
    : []

  const trendCounts = kpis.reduce(
    (acc, kpi) => {
      acc[kpi.trend] = (acc[kpi.trend] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const categories = Array.from(new Set(kpis.map((kpi) => kpi.category)))

  return (
    <div className="space-y-6">
      {/* KPI bar chart */}
      {barData.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-metallic-900 flex items-center gap-2">
              <ChartBarIcon className="w-5 h-5 text-primary-500" />
              KPI Overview
            </h3>
            <span className="text-xs text-metallic-400">Top {barData.length} metrics</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 8, right: 8, left: 8, bottom: 48 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef1f5" />
                <XAxis
                  dataKey="name"
                  angle={-35}
                  textAnchor="end"
                  interval={0}
                  tick={{ fontSize: 11, fill: '#6b7280' }}
                  height={60}
                />
                <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} width={70} />
                <Tooltip
                  formatter={(value: number, _name, item) => {
                    const unit = (item?.payload?.unit as string) || 'count'
                    return [formatValue(value, unit), 'Value']
                  }}
                  labelFormatter={(label, payload) =>
                    (payload?.[0]?.payload?.fullName as string) || label
                  }
                  contentStyle={tooltipStyle}
                  cursor={{ fill: 'rgba(12,144,233,0.06)' }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={index} fill={TREND_COLORS[entry.trend] || PRIMARY} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {/* Time-series line chart */}
      {seriesKeys.length > 0 && timeSeries.length > 1 && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-metallic-900 flex items-center gap-2">
              <ArrowTrendingUpIcon className="w-5 h-5 text-primary-500" />
              Trend Over Time
            </h3>
            <span className="text-xs text-metallic-400">
              {dateColumn} · {timeSeries.length} points
            </span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timeSeries} margin={{ top: 8, right: 16, left: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef1f5" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} width={70} />
                <Tooltip contentStyle={tooltipStyle} />
                {seriesKeys.map((key, index) => (
                  <Line
                    key={key}
                    type="monotone"
                    dataKey={key}
                    stroke={[PRIMARY, '#10b981', '#f59e0b', '#8b5cf6'][index % 4]}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-3">
            {seriesKeys.map((key, index) => (
              <span key={key} className="flex items-center gap-1.5 text-xs text-metallic-600">
                <span
                  className="w-3 h-0.5 rounded-full"
                  style={{ backgroundColor: [PRIMARY, '#10b981', '#f59e0b', '#8b5cf6'][index % 4] }}
                />
                {key}
              </span>
            ))}
          </div>
        </Card>
      )}

      {/* Written report summary */}
      <Card>
        <h3 className="text-lg font-semibold text-metallic-900 mb-4">Report Summary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-3 rounded-xl bg-metallic-50">
            <p className="text-2xl font-bold text-metallic-900">{rowCount.toLocaleString()}</p>
            <p className="text-xs text-metallic-500 mt-1">Records analysed</p>
          </div>
          <div className="p-3 rounded-xl bg-metallic-50">
            <p className="text-2xl font-bold text-metallic-900">{kpis.length}</p>
            <p className="text-xs text-metallic-500 mt-1">KPIs generated</p>
          </div>
          <div className="p-3 rounded-xl bg-success-50">
            <p className="text-2xl font-bold text-success-600">{trendCounts.up || 0}</p>
            <p className="text-xs text-metallic-500 mt-1">Trending up</p>
          </div>
          <div className="p-3 rounded-xl bg-error-50">
            <p className="text-2xl font-bold text-error-600">{trendCounts.down || 0}</p>
            <p className="text-xs text-metallic-500 mt-1">Trending down</p>
          </div>
        </div>

        {categories.length > 0 && (
          <div className="mt-4 pt-4 border-t border-metallic-100">
            <p className="text-sm font-medium text-metallic-700 mb-2">Coverage</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <span
                  key={category}
                  className={clsx(
                    'text-xs px-2.5 py-1 rounded-full',
                    'bg-primary-50 text-primary-700',
                  )}
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

export default KpiCharts
