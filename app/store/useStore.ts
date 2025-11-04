import { create } from 'zustand'
import { addDays, format } from 'date-fns'

export interface Employee {
  id: string
  name: string
  email: string
  phone: string
}

export interface Task {
  id: string
  title: string
  description: string
  assignedTo: string
  startDate: string
  deadline: string
  status: 'pending' | 'in-progress' | 'completed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
}

export interface Meeting {
  id: string
  title: string
  description: string
  participants: string[]
  startTime: string
  endTime: string
  isUrgent: boolean
}

export interface NotificationSettings {
  whatsapp: boolean
  email: boolean
  sms: boolean
  inApp: boolean
}

interface Store {
  employees: Employee[]
  tasks: Task[]
  meetings: Meeting[]
  notificationSettings: NotificationSettings
  addEmployee: (employee: Omit<Employee, 'id'>) => void
  updateEmployee: (id: string, employee: Partial<Employee>) => void
  deleteEmployee: (id: string) => void
  addTask: (task: Omit<Task, 'id'>) => void
  updateTask: (id: string, task: Partial<Task>) => void
  deleteTask: (id: string) => void
  addMeeting: (meeting: Omit<Meeting, 'id'>) => void
  rescheduleTasksForMeeting: (meeting: Meeting) => void
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void
  sendReminder: (taskId: string) => void
  generateDailyReport: () => {
    completed: Task[]
    pending: Task[]
    inProgress: Task[]
    overdue: Task[]
  }
}

export const useStore = create<Store>((set, get) => ({
  employees: [],
  tasks: [],
  meetings: [],
  notificationSettings: {
    whatsapp: true,
    email: true,
    sms: false,
    inApp: true,
  },

  addEmployee: (employee) =>
    set((state) => ({
      employees: [...state.employees, { ...employee, id: crypto.randomUUID() }],
    })),

  updateEmployee: (id, employee) =>
    set((state) => ({
      employees: state.employees.map((e) =>
        e.id === id ? { ...e, ...employee } : e
      ),
    })),

  deleteEmployee: (id) =>
    set((state) => ({
      employees: state.employees.filter((e) => e.id !== id),
    })),

  addTask: (task) =>
    set((state) => ({
      tasks: [...state.tasks, { ...task, id: crypto.randomUUID() }],
    })),

  updateTask: (id, task) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...task } : t)),
    })),

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    })),

  addMeeting: (meeting) => {
    const newMeeting = { ...meeting, id: crypto.randomUUID() }
    set((state) => ({
      meetings: [...state.meetings, newMeeting],
    }))
    if (newMeeting.isUrgent) {
      get().rescheduleTasksForMeeting(newMeeting)
    }
  },

  rescheduleTasksForMeeting: (meeting) => {
    const meetingStart = new Date(meeting.startTime)
    const meetingEnd = new Date(meeting.endTime)

    set((state) => {
      const updatedTasks = state.tasks.map((task) => {
        if (!meeting.participants.includes(task.assignedTo)) return task

        const taskStart = new Date(task.startDate)
        const taskDeadline = new Date(task.deadline)

        // Check if task overlaps with meeting
        if (taskStart <= meetingEnd && taskDeadline >= meetingStart) {
          // Reschedule task after meeting ends
          const newStartDate = new Date(
            Math.max(meetingEnd.getTime(), taskStart.getTime())
          )
          const duration = taskDeadline.getTime() - taskStart.getTime()
          const newDeadline = new Date(newStartDate.getTime() + duration)

          return {
            ...task,
            startDate: format(newStartDate, "yyyy-MM-dd'T'HH:mm"),
            deadline: format(newDeadline, "yyyy-MM-dd'T'HH:mm"),
          }
        }

        return task
      })

      return { tasks: updatedTasks }
    })
  },

  updateNotificationSettings: (settings) =>
    set((state) => ({
      notificationSettings: { ...state.notificationSettings, ...settings },
    })),

  sendReminder: (taskId) => {
    const state = get()
    const task = state.tasks.find((t) => t.id === taskId)
    if (!task) return

    const employee = state.employees.find((e) => e.id === task.assignedTo)
    if (!employee) return

    // Simulate sending notifications
    const { notificationSettings } = state
    const notifications = []

    if (notificationSettings.whatsapp) {
      notifications.push(`WhatsApp to ${employee.phone}`)
    }
    if (notificationSettings.email) {
      notifications.push(`Email to ${employee.email}`)
    }
    if (notificationSettings.sms) {
      notifications.push(`SMS to ${employee.phone}`)
    }

    console.log(
      `Reminder sent for task "${task.title}" via: ${notifications.join(', ')}`
    )
  },

  generateDailyReport: () => {
    const state = get()
    const now = new Date()
    const today = format(now, 'yyyy-MM-dd')

    const completed = state.tasks.filter((t) => t.status === 'completed')
    const pending = state.tasks.filter((t) => t.status === 'pending')
    const inProgress = state.tasks.filter((t) => t.status === 'in-progress')
    const overdue = state.tasks.filter(
      (t) =>
        t.status !== 'completed' &&
        new Date(t.deadline) < now
    )

    return { completed, pending, inProgress, overdue }
  },
}))
