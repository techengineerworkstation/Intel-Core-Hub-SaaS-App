import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  UsersIcon,
  ChartBarIcon,
  TrophyIcon,
  ArrowUpTrayIcon,
  ArrowDownTrayIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  InboxIcon,
} from '@heroicons/react/24/outline'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { EmployeeProductivityDashboard } from '../components/EmployeeProductivityDashboard'
import { supabase } from '../lib/supabase'
import { useAppStore } from '../store/useAppStore'
import { clsx } from 'clsx'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const departments = ['All', 'Engineering', 'Sales', 'Marketing', 'HR', 'Finance', 'Operations', 'Design']
const roles = ['All', 'Software Engineer', 'Senior Engineer', 'Team Lead', 'Manager', 'Director', 'VP', 'Individual Contributor']

export const EmployeePerformance = () => {
  const {
    employeeMetrics,
    setEmployeeMetrics,
    activeEmployeeMetric,
    setActiveEmployeeMetric,
    addEmployeeMetric,
    updateEmployeeMetric,
    removeEmployeeMetric,
  } = useAppStore()
  const { user } = useAppStore()

  const [filteredMetrics, setFilteredMetrics] = useState(employeeMetrics)
  const [searchQuery, setSearchQuery] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('All')
  const [roleFilter, setRoleFilter] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingMetric, setEditingMetric] = useState<typeof activeEmployeeMetric>(null)
  const [formData, setFormData] = useState({
    employee_id: '',
    employee_name: '',
    department: 'Engineering',
    role: 'Software Engineer',
    productivity_score: 75,
    encouragement_score: 70,
    performance_score: 72,
    tasks_completed: 0,
    tasks_assigned: 0,
    hours_worked: 160,
    overtime_hours: 0,
    peer_recognitions: 0,
    manager_feedback_score: 70,
    training_hours: 0,
    certifications_earned: 0,
    attendance_rate: 95,
    engagement_score: 70,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMetrics()
  }, [user])

  const loadMetrics = async () => {
    if (!user) {
      setLoading(false)
      return
    }
    try {
      const { data, error } = await supabase
        .from('employee_metrics')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
      if (error) throw error
      setEmployeeMetrics((data || []) as any)
    } catch (err) {
      console.error('Failed to load employee metrics', err)
    } finally {
      setLoading(false)
    }
  }

  // Filter metrics based on search and filters
  useEffect(() => {
    let result = employeeMetrics

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (m) =>
          m.employee_name.toLowerCase().includes(query) ||
          m.employee_id.toLowerCase().includes(query) ||
          m.department.toLowerCase().includes(query) ||
          m.role.toLowerCase().includes(query)
      )
    }

    if (departmentFilter !== 'All') {
      result = result.filter((m) => m.department === departmentFilter)
    }

    if (roleFilter !== 'All') {
      result = result.filter((m) => m.role === roleFilter)
    }

    setFilteredMetrics(result)
  }, [employeeMetrics, searchQuery, departmentFilter, roleFilter])

  const handleOpenModal = (metric?: typeof activeEmployeeMetric) => {
    if (metric) {
      setEditingMetric(metric)
      setFormData({
        employee_id: metric.employee_id,
        employee_name: metric.employee_name,
        department: metric.department,
        role: metric.role,
        productivity_score: metric.productivity_score,
        encouragement_score: metric.encouragement_score,
        performance_score: metric.performance_score,
        tasks_completed: metric.tasks_completed,
        tasks_assigned: metric.tasks_assigned,
        hours_worked: metric.hours_worked,
        overtime_hours: metric.overtime_hours,
        peer_recognitions: metric.peer_recognitions,
        manager_feedback_score: metric.manager_feedback_score,
        training_hours: metric.training_hours,
        certifications_earned: metric.certifications_earned,
        attendance_rate: metric.attendance_rate,
        engagement_score: metric.engagement_score,
      })
    } else {
      setEditingMetric(null)
      setFormData({
        employee_id: '',
        employee_name: '',
        department: 'Engineering',
        role: 'Software Engineer',
        productivity_score: 75,
        encouragement_score: 70,
        performance_score: 72,
        tasks_completed: 0,
        tasks_assigned: 0,
        hours_worked: 160,
        overtime_hours: 0,
        peer_recognitions: 0,
        manager_feedback_score: 70,
        training_hours: 0,
        certifications_earned: 0,
        attendance_rate: 95,
        engagement_score: 70,
      })
    }
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    setLoading(true)
    try {
      const period_start = new Date(new Date().setDate(1)).toISOString().split('T')[0]
      const period_end = new Date(new Date().setMonth(new Date().getMonth() + 1, 0)).toISOString().split('T')[0]

      if (editingMetric) {
        const { error } = await (supabase.from('employee_metrics') as any)
          .update(formData as any)
          .eq('id', editingMetric.id)
          .eq('user_id', user.id)
        if (error) throw error
        await loadMetrics()
      } else {
        const { error } = await supabase.from('employee_metrics').insert({
          ...formData,
          user_id: user.id,
          period_start,
          period_end,
        } as any)
        if (error) throw error
        await loadMetrics()
      }
      setIsModalOpen(false)
    } catch (err: any) {
      alert(err.message || 'Failed to save employee metric')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!user) return
    if (!confirm('Are you sure you want to delete this employee metric?')) return
    setLoading(true)
    try {
      const { error } = await supabase.from('employee_metrics').delete().eq('id', id).eq('user_id', user.id)
      if (error) throw error
      await loadMetrics()
    } catch (err: any) {
      alert(err.message || 'Failed to delete employee metric')
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'success'
    if (score >= 75) return 'primary'
    if (score >= 60) return 'warning'
    return 'error'
  }

  const getScoreIcon = (score: number) => {
    if (score >= 90) return <TrophyIcon className="w-4 h-4 text-success-500" />
    if (score >= 75) return <ArrowUpTrayIcon className="w-4 h-4 text-primary-500" />
    if (score >= 60) return <ArrowDownTrayIcon className="w-4 h-4 text-warning-500" />
    return <ArrowDownTrayIcon className="w-4 h-4 text-error-500" />
  }

  const totalEmployees = employeeMetrics.length
  const avgProductivity = totalEmployees > 0
    ? Math.round(employeeMetrics.reduce((sum, m) => sum + m.productivity_score, 0) / totalEmployees)
    : 0
  const avgEncouragement = totalEmployees > 0
    ? Math.round(employeeMetrics.reduce((sum, m) => sum + m.encouragement_score, 0) / totalEmployees)
    : 0
  const avgPerformance = totalEmployees > 0
    ? Math.round(employeeMetrics.reduce((sum, m) => sum + m.performance_score, 0) / totalEmployees)
    : 0
  const avgAttendance = totalEmployees > 0
    ? Math.round(employeeMetrics.reduce((sum, m) => sum + m.attendance_rate, 0) / totalEmployees)
    : 0

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-metallic-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-metallic-500">Loading employee data...</p>
        </div>
      </div>
    )
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-metallic-900">Employee Performance & Productivity</h1>
          <p className="text-metallic-500 mt-1">Track productivity, encouragement, and performance metrics</p>
        </div>
        <Button leftIcon={<PlusIcon className="w-5 h-5" />} onClick={() => handleOpenModal()}>
          Add Employee Metric
        </Button>
      </motion.div>

      {/* Empty state */}
      {totalEmployees === 0 && (
        <motion.div variants={item}>
          <Card className="bg-metallic-50 border border-metallic-200 p-8 text-center">
            <InboxIcon className="w-16 h-16 mx-auto text-metallic-300 mb-4" />
            <h3 className="text-lg font-semibold text-metallic-900 mb-2">No employee metrics yet</h3>
            <p className="text-metallic-600 mb-6 max-w-md mx-auto">
              Add your first employee to begin tracking productivity, encouragement, and performance scores. Your team averages will appear here.
            </p>
            <Button leftIcon={<PlusIcon className="w-4 h-4" />} onClick={() => handleOpenModal()}>
              Add Employee Metric
            </Button>
          </Card>
        </motion.div>
      )}

      {totalEmployees > 0 && (
        <>
          {/* Summary Cards */}
          <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary-500 to-primary-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-100 text-sm">Total Employees</p>
              <p className="text-3xl font-bold mt-1">{totalEmployees}</p>
            </div>
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
              <UsersIcon className="w-7 h-7" />
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-success-500 to-success-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-success-100 text-sm">Avg Productivity</p>
              <p className="text-3xl font-bold mt-1">{avgProductivity}%</p>
            </div>
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
              <ChartBarIcon className="w-7 h-7" />
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-warning-500 to-warning-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-warning-100 text-sm">Avg Encouragement</p>
              <p className="text-3xl font-bold mt-1">{avgEncouragement}%</p>
            </div>
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
              <ArrowUpTrayIcon className="w-7 h-7" />
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-primary-600 to-primary-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-100 text-sm">Avg Performance</p>
              <p className="text-3xl font-bold mt-1">{avgPerformance}%</p>
            </div>
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
              <TrophyIcon className="w-7 h-7" />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Filters */}
      <motion.div variants={item} className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-metallic-400" />
            <Input
              placeholder="Search by name, ID, department, role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="input min-w-[180px]"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="input min-w-[180px]"
            >
              {roles.map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            <Button variant="ghost" leftIcon={<FunnelIcon className="w-5 h-5" />}>
              Filters
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Dashboard */}
      <motion.div variants={item}>
        <EmployeeProductivityDashboard metrics={filteredMetrics} />
      </motion.div>

      {/* Employee Detail Table */}
      <motion.div variants={item}>
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-metallic-900">Employee Details</h3>
            <Badge variant="primary">{filteredMetrics.length} employees</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-metallic-500 border-b border-metallic-100">
                  <th className="pb-3 font-medium">Employee</th>
                  <th className="pb-3 font-medium">Department</th>
                  <th className="pb-3 font-medium">Role</th>
                  <th className="pb-3 font-medium">Productivity</th>
                  <th className="pb-3 font-medium">Encouragement</th>
                  <th className="pb-3 font-medium">Performance</th>
                  <th className="pb-3 font-medium">Tasks</th>
                  <th className="pb-3 font-medium">Hours</th>
                  <th className="pb-3 font-medium">Attendance</th>
                  <th className="pb-3 font-medium">Engagement</th>
                  <th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-metallic-100">
                {filteredMetrics.map((metric) => (
                  <tr key={metric.id} className="hover:bg-metallic-50 transition-colors">
                    <td className="py-4 font-medium text-metallic-900">{metric.employee_name}</td>
                    <td className="py-4 text-metallic-600">{metric.department}</td>
                    <td className="py-4 text-metallic-600">{metric.role}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-metallic-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                            style={{ width: `${metric.productivity_score}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{metric.productivity_score}%</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-metallic-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-success-500 to-success-600 rounded-full"
                            style={{ width: `${metric.encouragement_score}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{metric.encouragement_score}%</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-metallic-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-error-500 to-error-600 rounded-full"
                            style={{ width: `${metric.performance_score}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{metric.performance_score}%</span>
                      </div>
                    </td>
                    <td className="py-4 text-metallic-600">
                      {metric.tasks_completed}/{metric.tasks_assigned}
                    </td>
                    <td className="py-4 text-metallic-600">{metric.hours_worked}h</td>
                    <td className="py-4">
                      <Badge variant={metric.attendance_rate >= 95 ? 'success' : metric.attendance_rate >= 90 ? 'primary' : 'warning'}>
                        {metric.attendance_rate}%
                      </Badge>
                    </td>
                    <td className="py-4 text-metallic-600">{metric.engagement_score}%</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenModal(metric)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-error-500 hover:bg-error-50"
                          onClick={() => handleDelete(metric.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredMetrics.length === 0 && (
              <div className="text-center py-12 text-metallic-500">
                <UsersIcon className="w-12 h-12 mx-auto mb-4 text-metallic-300" />
                <p>No employees found matching your criteria</p>
              </div>
            )}
          </div>
        </Card>
      </motion.div>
      </>
    )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingMetric ? 'Edit Employee Metric' : 'Add Employee Metric'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Employee ID"
              value={formData.employee_id}
              onChange={(e) => setFormData({ ...formData, employee_id: e.target.value })}
              placeholder="EMP-001"
              required
            />
            <Input
              label="Employee Name"
              value={formData.employee_name}
              onChange={(e) => setFormData({ ...formData, employee_name: e.target.value })}
              placeholder="John Doe"
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              className="input"
            >
              <option value="Engineering">Engineering</option>
              <option value="Sales">Sales</option>
              <option value="Marketing">Marketing</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Operations">Operations</option>
              <option value="Design">Design</option>
            </select>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="input"
            >
              <option value="Software Engineer">Software Engineer</option>
              <option value="Senior Engineer">Senior Engineer</option>
              <option value="Team Lead">Team Lead</option>
              <option value="Manager">Manager</option>
              <option value="Director">Director</option>
              <option value="VP">VP</option>
              <option value="Individual Contributor">Individual Contributor</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Productivity Score"
              type="number"
              min="0"
              max="100"
              value={formData.productivity_score}
              onChange={(e) => setFormData({ ...formData, productivity_score: parseInt(e.target.value) })}
              helperText="0-100"
            />
            <Input
              label="Encouragement Score"
              type="number"
              min="0"
              max="100"
              value={formData.encouragement_score}
              onChange={(e) => setFormData({ ...formData, encouragement_score: parseInt(e.target.value) })}
              helperText="0-100"
            />
            <Input
              label="Performance Score"
              type="number"
              min="0"
              max="100"
              value={formData.performance_score}
              onChange={(e) => setFormData({ ...formData, performance_score: parseInt(e.target.value) })}
              helperText="0-100"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Tasks Completed"
              type="number"
              min="0"
              value={formData.tasks_completed}
              onChange={(e) => setFormData({ ...formData, tasks_completed: parseInt(e.target.value) })}
            />
            <Input
              label="Tasks Assigned"
              type="number"
              min="0"
              value={formData.tasks_assigned}
              onChange={(e) => setFormData({ ...formData, tasks_assigned: parseInt(e.target.value) })}
            />
            <Input
              label="Hours Worked"
              type="number"
              min="0"
              value={formData.hours_worked}
              onChange={(e) => setFormData({ ...formData, hours_worked: parseInt(e.target.value) })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Overtime Hours"
              type="number"
              min="0"
              value={formData.overtime_hours}
              onChange={(e) => setFormData({ ...formData, overtime_hours: parseInt(e.target.value) })}
            />
            <Input
              label="Peer Recognitions"
              type="number"
              min="0"
              value={formData.peer_recognitions}
              onChange={(e) => setFormData({ ...formData, peer_recognitions: parseInt(e.target.value) })}
            />
            <Input
              label="Manager Feedback Score"
              type="number"
              min="0"
              max="100"
              value={formData.manager_feedback_score}
              onChange={(e) => setFormData({ ...formData, manager_feedback_score: parseInt(e.target.value) })}
              helperText="0-100"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Training Hours"
              type="number"
              min="0"
              value={formData.training_hours}
              onChange={(e) => setFormData({ ...formData, training_hours: parseInt(e.target.value) })}
            />
            <Input
              label="Certifications Earned"
              type="number"
              min="0"
              value={formData.certifications_earned}
              onChange={(e) => setFormData({ ...formData, certifications_earned: parseInt(e.target.value) })}
            />
            <Input
              label="Attendance Rate"
              type="number"
              min="0"
              max="100"
              value={formData.attendance_rate}
              onChange={(e) => setFormData({ ...formData, attendance_rate: parseInt(e.target.value) })}
              helperText="0-100%"
            />
          </div>

          <Input
            label="Engagement Score"
            type="number"
            min="0"
            max="100"
            value={formData.engagement_score}
            onChange={(e) => setFormData({ ...formData, engagement_score: parseInt(e.target.value) })}
            helperText="0-100"
          />

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingMetric ? 'Update Metric' : 'Add Metric'}
            </Button>
          </div>
        </form>
      </Modal>
    </motion.div>
  )
}

export default EmployeePerformance