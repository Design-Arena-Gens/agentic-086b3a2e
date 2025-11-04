'use client'

import { useState } from 'react'
import { EmployeeManager } from './components/EmployeeManager'
import { TaskScheduler } from './components/TaskScheduler'
import { MeetingManager } from './components/MeetingManager'
import { NotificationSettings } from './components/NotificationSettings'
import { DailyReport } from './components/DailyReport'
import { Calendar, Users, Bell, FileText } from 'lucide-react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('schedule')

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        <header className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-indigo-900 mb-2">
            Team Task Scheduler AI
          </h1>
          <p className="text-gray-600">
            Intelligent task scheduling, meeting management, and team coordination
          </p>
        </header>

        <div className="bg-white rounded-lg shadow-lg">
          <nav className="flex border-b">
            <button
              onClick={() => setActiveTab('schedule')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                activeTab === 'schedule'
                  ? 'border-b-2 border-indigo-600 text-indigo-600'
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              <Calendar size={20} />
              Schedule Tasks
            </button>
            <button
              onClick={() => setActiveTab('employees')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                activeTab === 'employees'
                  ? 'border-b-2 border-indigo-600 text-indigo-600'
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              <Users size={20} />
              Employees
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                activeTab === 'notifications'
                  ? 'border-b-2 border-indigo-600 text-indigo-600'
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              <Bell size={20} />
              Notifications
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                activeTab === 'reports'
                  ? 'border-b-2 border-indigo-600 text-indigo-600'
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              <FileText size={20} />
              Reports
            </button>
          </nav>

          <div className="p-6">
            {activeTab === 'schedule' && (
              <div className="space-y-6">
                <TaskScheduler />
                <MeetingManager />
              </div>
            )}
            {activeTab === 'employees' && <EmployeeManager />}
            {activeTab === 'notifications' && <NotificationSettings />}
            {activeTab === 'reports' && <DailyReport />}
          </div>
        </div>
      </div>
    </main>
  )
}
