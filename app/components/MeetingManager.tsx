'use client'

import { useState } from 'react'
import { useStore } from '../store/useStore'
import { format } from 'date-fns'
import { Plus, AlertTriangle } from 'lucide-react'

export function MeetingManager() {
  const { employees, meetings, addMeeting } = useStore()
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    participants: [] as string[],
    startTime: '',
    endTime: '',
    isUrgent: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addMeeting(formData)
    setFormData({
      title: '',
      description: '',
      participants: [],
      startTime: '',
      endTime: '',
      isUrgent: false,
    })
    setIsAdding(false)
  }

  const toggleParticipant = (employeeId: string) => {
    setFormData({
      ...formData,
      participants: formData.participants.includes(employeeId)
        ? formData.participants.filter((id) => id !== employeeId)
        : [...formData.participants, employeeId],
    })
  }

  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Meetings</h2>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus size={20} />
          Add Meeting
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6">
          <h3 className="text-lg font-semibold mb-4">Schedule Meeting</h3>
          <div className="grid grid-cols-1 gap-4 mb-4">
            <input
              type="text"
              placeholder="Meeting Title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={3}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Start Time
                </label>
                <input
                  type="datetime-local"
                  value={formData.startTime}
                  onChange={(e) =>
                    setFormData({ ...formData, startTime: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  End Time
                </label>
                <input
                  type="datetime-local"
                  value={formData.endTime}
                  onChange={(e) =>
                    setFormData({ ...formData, endTime: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Participants
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {employees.map((emp) => (
                  <label
                    key={emp.id}
                    className="flex items-center gap-2 p-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100"
                  >
                    <input
                      type="checkbox"
                      checked={formData.participants.includes(emp.id)}
                      onChange={() => toggleParticipant(emp.id)}
                      className="rounded text-purple-600 focus:ring-purple-500"
                    />
                    <span className="text-sm">{emp.name}</span>
                  </label>
                ))}
              </div>
            </div>
            <label className="flex items-center gap-2 p-3 border-2 border-orange-300 bg-orange-50 rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isUrgent}
                onChange={(e) =>
                  setFormData({ ...formData, isUrgent: e.target.checked })
                }
                className="rounded text-orange-600 focus:ring-orange-500"
              />
              <AlertTriangle size={20} className="text-orange-600" />
              <span className="font-medium text-orange-800">
                Urgent - Auto-reschedule conflicting tasks
              </span>
            </label>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Schedule Meeting
            </button>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {meetings.map((meeting) => (
          <div
            key={meeting.id}
            className={`bg-white border-2 p-4 rounded-lg shadow-sm ${
              meeting.isUrgent ? 'border-orange-400' : 'border-gray-200'
            }`}
          >
            <div className="flex items-start gap-3">
              {meeting.isUrgent && (
                <AlertTriangle className="text-orange-600 flex-shrink-0 mt-1" size={20} />
              )}
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-gray-800">
                  {meeting.title}
                  {meeting.isUrgent && (
                    <span className="ml-2 px-2 py-1 text-xs bg-orange-100 text-orange-800 rounded-full">
                      URGENT
                    </span>
                  )}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{meeting.description}</p>
                <div className="mt-3 text-sm text-gray-600">
                  <p>
                    📅{' '}
                    {format(new Date(meeting.startTime), 'MMM dd, yyyy HH:mm')} -{' '}
                    {format(new Date(meeting.endTime), 'HH:mm')}
                  </p>
                  <p className="mt-1">
                    👥 Participants:{' '}
                    {meeting.participants
                      .map(
                        (id) => employees.find((e) => e.id === id)?.name
                      )
                      .join(', ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {meetings.length === 0 && !isAdding && (
        <div className="text-center py-8 text-gray-500">
          <p>No meetings scheduled.</p>
        </div>
      )}
    </div>
  )
}
