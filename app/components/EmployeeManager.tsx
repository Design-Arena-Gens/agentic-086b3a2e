'use client'

import { useState } from 'react'
import { useStore } from '../store/useStore'
import { UserPlus, Trash2, Edit, Users } from 'lucide-react'

export function EmployeeManager() {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useStore()
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingId) {
      updateEmployee(editingId, formData)
      setEditingId(null)
    } else {
      addEmployee(formData)
    }
    setFormData({ name: '', email: '', phone: '' })
    setIsAdding(false)
  }

  const handleEdit = (id: string) => {
    const employee = employees.find((e) => e.id === id)
    if (employee) {
      setFormData({
        name: employee.name,
        email: employee.email,
        phone: employee.phone,
      })
      setEditingId(id)
      setIsAdding(true)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Team Members</h2>
        <button
          onClick={() => {
            setIsAdding(!isAdding)
            setEditingId(null)
            setFormData({ name: '', email: '', phone: '' })
          }}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <UserPlus size={20} />
          Add Employee
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? 'Edit Employee' : 'Add New Employee'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              {editingId ? 'Update' : 'Add'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAdding(false)
                setEditingId(null)
                setFormData({ name: '', email: '', phone: '' })
              }}
              className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {employees.map((employee) => (
          <div
            key={employee.id}
            className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm"
          >
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-semibold text-lg text-gray-800">
                {employee.name}
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(employee.id)}
                  className="text-indigo-600 hover:text-indigo-800"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => deleteEmployee(employee.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p>📧 {employee.email}</p>
              <p>📱 {employee.phone}</p>
            </div>
          </div>
        ))}
      </div>

      {employees.length === 0 && !isAdding && (
        <div className="text-center py-12 text-gray-500">
          <Users size={48} className="mx-auto mb-4 opacity-50" />
          <p>No employees added yet. Click "Add Employee" to get started.</p>
        </div>
      )}
    </div>
  )
}
