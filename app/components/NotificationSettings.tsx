'use client'

import { useStore } from '../store/useStore'
import { Bell, Mail, MessageSquare, Smartphone } from 'lucide-react'

export function NotificationSettings() {
  const { notificationSettings, updateNotificationSettings, tasks, employees, sendReminder } =
    useStore()

  const toggleSetting = (key: keyof typeof notificationSettings) => {
    updateNotificationSettings({ [key]: !notificationSettings[key] })
  }

  const sendTestReminder = (taskId: string) => {
    sendReminder(taskId)
    alert('Reminder sent! (Check console for details)')
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Notification Settings
      </h2>

      <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-sm mb-6">
        <h3 className="text-lg font-semibold mb-4">Reminder Channels</h3>
        <p className="text-sm text-gray-600 mb-4">
          Choose how you want to receive task reminders and updates
        </p>
        <div className="space-y-4">
          <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="checkbox"
              checked={notificationSettings.whatsapp}
              onChange={() => toggleSetting('whatsapp')}
              className="w-5 h-5 rounded text-green-600 focus:ring-green-500"
            />
            <MessageSquare className="text-green-600" size={24} />
            <div className="flex-1">
              <div className="font-medium">WhatsApp</div>
              <div className="text-sm text-gray-600">
                Send reminders via WhatsApp messages
              </div>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="checkbox"
              checked={notificationSettings.email}
              onChange={() => toggleSetting('email')}
              className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500"
            />
            <Mail className="text-blue-600" size={24} />
            <div className="flex-1">
              <div className="font-medium">Email</div>
              <div className="text-sm text-gray-600">
                Send reminders via Gmail/Email
              </div>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="checkbox"
              checked={notificationSettings.sms}
              onChange={() => toggleSetting('sms')}
              className="w-5 h-5 rounded text-purple-600 focus:ring-purple-500"
            />
            <Smartphone className="text-purple-600" size={24} />
            <div className="flex-1">
              <div className="font-medium">SMS</div>
              <div className="text-sm text-gray-600">
                Send reminders via text messages
              </div>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="checkbox"
              checked={notificationSettings.inApp}
              onChange={() => toggleSetting('inApp')}
              className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <Bell className="text-indigo-600" size={24} />
            <div className="flex-1">
              <div className="font-medium">In-App Notifications</div>
              <div className="text-sm text-gray-600">
                Show notifications within the app
              </div>
            </div>
          </label>
        </div>
      </div>

      <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Send Manual Reminders</h3>
        <p className="text-sm text-gray-600 mb-4">
          Send immediate reminders for specific tasks
        </p>
        <div className="space-y-3">
          {tasks.filter(t => t.status !== 'completed').map((task) => {
            const employee = employees.find((e) => e.id === task.assignedTo)
            return (
              <div
                key={task.id}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
              >
                <div className="flex-1">
                  <div className="font-medium">{task.title}</div>
                  <div className="text-sm text-gray-600">
                    Assigned to: {employee?.name || 'Unassigned'}
                  </div>
                </div>
                <button
                  onClick={() => sendTestReminder(task.id)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
                >
                  Send Reminder
                </button>
              </div>
            )
          })}
          {tasks.filter(t => t.status !== 'completed').length === 0 && (
            <p className="text-center py-4 text-gray-500">
              No active tasks to send reminders for
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
