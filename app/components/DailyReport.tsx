'use client'

import { useStore } from '../store/useStore'
import { format } from 'date-fns'
import { CheckCircle, Clock, AlertCircle, XCircle, Download } from 'lucide-react'

export function DailyReport() {
  const { employees, generateDailyReport } = useStore()
  const report = generateDailyReport()

  const exportReport = () => {
    const reportText = `
DAILY WORK REPORT
Generated: ${format(new Date(), 'MMMM dd, yyyy HH:mm')}

========================================
COMPLETED TASKS (${report.completed.length})
========================================
${report.completed
  .map((task) => {
    const employee = employees.find((e) => e.id === task.assignedTo)
    return `
✓ ${task.title}
  Assigned to: ${employee?.name || 'Unassigned'}
  Priority: ${task.priority.toUpperCase()}
  Deadline: ${format(new Date(task.deadline), 'MMM dd, yyyy HH:mm')}
  Description: ${task.description}
`
  })
  .join('\n')}

========================================
IN PROGRESS (${report.inProgress.length})
========================================
${report.inProgress
  .map((task) => {
    const employee = employees.find((e) => e.id === task.assignedTo)
    return `
⟳ ${task.title}
  Assigned to: ${employee?.name || 'Unassigned'}
  Priority: ${task.priority.toUpperCase()}
  Deadline: ${format(new Date(task.deadline), 'MMM dd, yyyy HH:mm')}
  Description: ${task.description}
`
  })
  .join('\n')}

========================================
PENDING (${report.pending.length})
========================================
${report.pending
  .map((task) => {
    const employee = employees.find((e) => e.id === task.assignedTo)
    return `
○ ${task.title}
  Assigned to: ${employee?.name || 'Unassigned'}
  Priority: ${task.priority.toUpperCase()}
  Deadline: ${format(new Date(task.deadline), 'MMM dd, yyyy HH:mm')}
  Description: ${task.description}
`
  })
  .join('\n')}

========================================
OVERDUE (${report.overdue.length})
========================================
${report.overdue
  .map((task) => {
    const employee = employees.find((e) => e.id === task.assignedTo)
    return `
⚠ ${task.title}
  Assigned to: ${employee?.name || 'Unassigned'}
  Priority: ${task.priority.toUpperCase()}
  Deadline: ${format(new Date(task.deadline), 'MMM dd, yyyy HH:mm')}
  Description: ${task.description}
`
  })
  .join('\n')}

========================================
SUMMARY
========================================
Total Tasks: ${
      report.completed.length +
      report.inProgress.length +
      report.pending.length
    }
Completion Rate: ${
      report.completed.length + report.inProgress.length + report.pending.length > 0
        ? Math.round(
            (report.completed.length /
              (report.completed.length +
                report.inProgress.length +
                report.pending.length)) *
              100
          )
        : 0
    }%
Tasks On Track: ${
      report.completed.length + report.inProgress.length + report.pending.length - report.overdue.length
    }
Overdue Tasks: ${report.overdue.length}
`

    const blob = new Blob([reportText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `daily-report-${format(new Date(), 'yyyy-MM-dd')}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const StatCard = ({
    title,
    count,
    icon,
    color,
  }: {
    title: string
    count: number
    icon: React.ReactNode
    color: string
  }) => (
    <div className={`bg-white border-2 ${color} p-6 rounded-lg shadow-sm`}>
      <div className="flex items-center gap-3 mb-2">
        {icon}
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      </div>
      <p className="text-3xl font-bold text-gray-900">{count}</p>
    </div>
  )

  const TaskList = ({
    tasks,
    icon,
    emptyMessage,
  }: {
    tasks: typeof report.completed
    icon: React.ReactNode
    emptyMessage: string
  }) => (
    <div className="space-y-3">
      {tasks.length === 0 ? (
        <p className="text-center py-4 text-gray-500">{emptyMessage}</p>
      ) : (
        tasks.map((task) => {
          const employee = employees.find((e) => e.id === task.assignedTo)
          return (
            <div
              key={task.id}
              className="bg-white border border-gray-200 p-4 rounded-lg"
            >
              <div className="flex items-start gap-3">
                {icon}
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">{task.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    {task.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2 text-sm text-gray-600">
                    <span>👤 {employee?.name || 'Unassigned'}</span>
                    <span>
                      ⏰ {format(new Date(task.deadline), 'MMM dd, HH:mm')}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${
                        task.priority === 'urgent'
                          ? 'bg-red-100 text-red-800'
                          : task.priority === 'high'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {task.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })
      )}
    </div>
  )

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Daily Report</h2>
          <p className="text-sm text-gray-600">
            {format(new Date(), 'EEEE, MMMM dd, yyyy')}
          </p>
        </div>
        <button
          onClick={exportReport}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Download size={20} />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Completed"
          count={report.completed.length}
          icon={<CheckCircle className="text-green-600" size={24} />}
          color="border-green-300"
        />
        <StatCard
          title="In Progress"
          count={report.inProgress.length}
          icon={<Clock className="text-blue-600" size={24} />}
          color="border-blue-300"
        />
        <StatCard
          title="Pending"
          count={report.pending.length}
          icon={<AlertCircle className="text-yellow-600" size={24} />}
          color="border-yellow-300"
        />
        <StatCard
          title="Overdue"
          count={report.overdue.length}
          icon={<XCircle className="text-red-600" size={24} />}
          color="border-red-300"
        />
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <CheckCircle className="text-green-600" size={24} />
            Completed Tasks
          </h3>
          <TaskList
            tasks={report.completed}
            icon={<CheckCircle className="text-green-600" size={20} />}
            emptyMessage="No tasks completed yet"
          />
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Clock className="text-blue-600" size={24} />
            In Progress
          </h3>
          <TaskList
            tasks={report.inProgress}
            icon={<Clock className="text-blue-600" size={20} />}
            emptyMessage="No tasks in progress"
          />
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <AlertCircle className="text-yellow-600" size={24} />
            Pending Tasks
          </h3>
          <TaskList
            tasks={report.pending}
            icon={<AlertCircle className="text-yellow-600" size={20} />}
            emptyMessage="No pending tasks"
          />
        </div>

        {report.overdue.length > 0 && (
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <XCircle className="text-red-600" size={24} />
              Overdue Tasks
            </h3>
            <TaskList
              tasks={report.overdue}
              icon={<XCircle className="text-red-600" size={20} />}
              emptyMessage="No overdue tasks"
            />
          </div>
        )}
      </div>
    </div>
  )
}
