import { motion } from 'framer-motion'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  TrophyIcon,
  ArrowUpTrayIcon,
  ArrowDownTrayIcon,
  UsersIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline'
import { clsx } from 'clsx'
import { Card } from '../components/ui/Card'

interface BarChartProps {
  data: Array<{ name: string; [key: string]: any }>
  dataKey: string
  nameKey?: string
  title?: string
  height?: number
  colors?: string[]
  showGrid?: boolean
}

export const BarChartComponent = ({
  data,
  dataKey,
  nameKey = 'name',
  title,
  height = 300,
  colors = ['#0c90e9', '#015aa2', '#0b416e'],
  showGrid = true,
}: BarChartProps) => {
  return (
    <Card>
      {title && <h3 className="text-lg font-semibold text-metallic-900 mb-4">{title}</h3>}
      <div style={{ height: `${height}px` }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" opacity={showGrid ? 0.1 : 0} vertical={false} />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
            <YAxis
              type="category"
              dataKey={nameKey}
              width={120}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#334155', fontSize: 12, fontWeight: 500 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(12, 144, 233, 0.1)',
              }}
              formatter={(value: number) => [value.toLocaleString(), '']}
            />
            <Bar dataKey={dataKey} radius={[0, 4, 4, 0]} fill={colors[0]}>
              {data.map((entry, index) => (
                <Cell key={index} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

interface PieChartProps {
  data: Array<{ name: string; value: number; [key: string]: any }>
  dataKey: string
  nameKey?: string
  title?: string
  height?: number
  colors?: string[]
  innerRadius?: number
  outerRadius?: number
}

export const PieChartComponent = ({
  data,
  dataKey,
  nameKey = 'name',
  title,
  height = 300,
  colors = ['#0c90e9', '#015aa2', '#0b416e', '#22c55e', '#f59e0b', '#ef4444'],
  innerRadius = 60,
  outerRadius = 100,
}: PieChartProps) => {
  const total = data.reduce((sum, item) => sum + item[dataKey], 0)

  return (
    <Card>
      {title && <h3 className="text-lg font-semibold text-metallic-900 mb-4">{title}</h3>}
      <div className={`h-[${height}px] flex flex-col items-center`}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
              paddingAngle={2}
              dataKey={dataKey}
              nameKey={nameKey}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              labelLine={false}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(12, 144, 233, 0.1)',
              }}
              formatter={(value: number) => [value.toLocaleString(), '']}
            />
          </PieChart>
        </ResponsiveContainer>
        {title && (
          <div className="mt-4 text-center">
            <p className="text-3xl font-bold text-metallic-900">{data.reduce((sum, item) => sum + item[dataKey], 0).toLocaleString()}</p>
            <p className="text-sm text-metallic-500">Total</p>
          </div>
        )}
      </div>
    </Card>
  )
}

interface EmployeeProductivityProps {
  metrics: Array<{
    employee_id: string
    employee_name: string
    department: string
    role: string
    productivity_score: number
    encouragement_score: number
    performance_score: number
    tasks_completed: number
    tasks_assigned: number
    hours_worked: number
    overtime_hours: number
    peer_recognitions: number
    manager_feedback_score: number
    training_hours: number
    certifications_earned: number
    attendance_rate: number
    engagement_score: number
  }>
}

export const EmployeeProductivityDashboard = ({ metrics }: EmployeeProductivityProps) => {
  // Calculate department aggregates
  const deptData = metrics.reduce((acc, m) => {
    if (!acc[m.department]) {
      acc[m.department] = { productivity: 0, encouragement: 0, performance: 0, count: 0 }
    }
    acc[m.department].productivity += m.productivity_score
    acc[m.department].encouragement += m.encouragement_score
    acc[m.department].performance += m.performance_score
    acc[m.department].count += 1
    return acc
  }, {} as Record<string, { productivity: number; encouragement: number; performance: number; count: number }>)

  const deptAverages = Object.entries(deptData).map(([dept, data]) => ({
    name: dept,
    productivity: Math.round(data.productivity / data.count),
    encouragement: Math.round(data.encouragement / data.count),
    performance: Math.round(data.performance / data.count),
    count: data.count,
  }))

  // Top performers
  const topPerformers = [...metrics]
    .sort((a, b) => b.performance_score - a.performance_score)
    .slice(0, 5)

  // Encouragement leaders
  const encouragementLeaders = [...metrics]
    .sort((a, b) => b.encouragement_score - a.encouragement_score)
    .slice(0, 5)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Department Performance Overview */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <BarChartComponent
          data={deptAverages}
          dataKey="productivity"
          title="Department Productivity Average"
          height={300}
          colors={['#0c90e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316']}
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Encouragement */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <BarChartComponent
            data={deptAverages}
            dataKey="encouragement"
            title="Department Encouragement Average"
            height={300}
            colors={['#22c55e', '#0c90e9', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316']}
          />
        </motion.div>

        {/* Department Performance */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <BarChartComponent
            data={deptAverages}
            dataKey="performance"
            title="Department Performance Average"
            height={300}
            colors={['#ef4444', '#0c90e9', '#22c55e', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316']}
          />
        </motion.div>

        {/* Overall Distribution Pie Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card>
            <h3 className="text-lg font-semibold text-metallic-900 mb-4">Overall Score Distribution</h3>
            <div className="h-80 flex flex-col items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Productivity', value: Math.round(metrics.reduce((sum, m) => sum + m.productivity_score, 0) / metrics.length) },
                      { name: 'Encouragement', value: Math.round(metrics.reduce((sum, m) => sum + m.encouragement_score, 0) / metrics.length) },
                      { name: 'Performance', value: Math.round(metrics.reduce((sum, m) => sum + m.performance_score, 0) / metrics.length) },
                      { name: 'Engagement', value: Math.round(metrics.reduce((sum, m) => sum + m.engagement_score, 0) / metrics.length) },
                      { name: 'Attendance', value: Math.round(metrics.reduce((sum, m) => sum + m.attendance_rate, 0) / metrics.length) },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    <Cell fill="#0c90e9" />
                    <Cell fill="#22c55e" />
                    <Cell fill="#ef4444" />
                    <Cell fill="#f59e0b" />
                    <Cell fill="#8b5cf6" />
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(12, 144, 233, 0.1)',
                    }}
                    formatter={(value: number) => [`${value}%`, '']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Top Performers */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-metallic-900 mb-4 flex items-center gap-2">
            <TrophyIcon className="w-5 h-5 text-warning-500" />
            Top 5 Performers
          </h3>
          <div className="space-y-3">
            {topPerformers.map((performer, index) => (
              <div key={performer.employee_id} className="flex items-center justify-between p-3 rounded-lg hover:bg-metallic-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-bold text-sm">{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-metallic-900">{performer.employee_name}</p>
                    <p className="text-sm text-metallic-500">{performer.department} • {performer.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-primary-600">{performer.performance_score}%</p>
                  <p className="text-xs text-metallic-500">Performance</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-metallic-900 mb-4 flex items-center gap-2">
            <ArrowUpTrayIcon className="w-5 h-5 text-success-500" />
            Encouragement Leaders
          </h3>
          <div className="space-y-3">
            {encouragementLeaders.map((leader, index) => (
              <div key={leader.employee_id} className="flex items-center justify-between p-3 rounded-lg hover:bg-metallic-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-success-100 rounded-full flex items-center justify-center">
                    <span className="text-success-600 font-bold text-sm">{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-metallic-900">{leader.employee_name}</p>
                    <p className="text-sm text-metallic-500">{leader.department} • {leader.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-success-600">{leader.encouragement_score}%</p>
                  <p className="text-xs text-metallic-500">Encouragement</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}