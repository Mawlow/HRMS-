'use client'

import { useState, useMemo } from 'react'
import { employees as initialEmployees, departments, type Employee } from '@/data/employees'
import Card from '@/components/ui/Card'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import { useNotifications } from '@/context/NotificationContext'
import { formatDate, formatCurrency, getInitials } from '@/utils/formatters'

const STATUS_BADGE_VARIANT: Record<Employee['status'], 'green' | 'yellow' | 'red'> = {
  active: 'green',
  'on-leave': 'yellow',
  resigned: 'red',
}

export default function EmployeesPage() {
  const { showToast } = useNotifications()
  const [employeeList, setEmployeeList] = useState<Employee[]>(initialEmployees)
  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState<string>('')
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [profileModalOpen, setProfileModalOpen] = useState(false)
  const [addModalOpen, setAddModalOpen] = useState(false)

  const filteredEmployees = useMemo(() => {
    return employeeList.filter((emp) => {
      const matchesSearch =
        search === '' ||
        emp.firstName.toLowerCase().includes(search.toLowerCase()) ||
        emp.lastName.toLowerCase().includes(search.toLowerCase()) ||
        emp.email.toLowerCase().includes(search.toLowerCase()) ||
        emp.id.toLowerCase().includes(search.toLowerCase()) ||
        emp.position.toLowerCase().includes(search.toLowerCase())
      const matchesDept = !departmentFilter || emp.department === departmentFilter
      return matchesSearch && matchesDept
    })
  }, [employeeList, search, departmentFilter])

  const openProfile = (emp: Employee) => {
    setSelectedEmployee(emp)
    setProfileModalOpen(true)
  }

  const closeProfile = () => {
    setProfileModalOpen(false)
    setSelectedEmployee(null)
  }

  const handleAddEmployee = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const data = Object.fromEntries(formData.entries())
    console.log('Add employee form submitted:', data)
    showToast('Employee form submitted successfully', 'success')
    setAddModalOpen(false)
    form.reset()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Employees</h1>
        <button
          onClick={() => setAddModalOpen(true)}
          className="inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 transition-colors"
        >
          Add Employee
        </button>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search by name, email, ID, or position..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm placeholder-gray-400 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
            />
          </div>
          <div className="w-full sm:w-48">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none bg-white"
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <th className="pb-3 pr-4">ID</th>
                <th className="pb-3 pr-4">Name</th>
                <th className="pb-3 pr-4">Department</th>
                <th className="pb-3 pr-4">Position</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3">Hire Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((emp) => (
                <tr
                  key={emp.id}
                  onClick={() => openProfile(emp)}
                  className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="py-4 pr-4 text-sm font-medium text-gray-900">{emp.id}</td>
                  <td className="py-4 pr-4 text-sm text-gray-700">
                    {emp.firstName} {emp.lastName}
                  </td>
                  <td className="py-4 pr-4 text-sm text-gray-600">{emp.department}</td>
                  <td className="py-4 pr-4 text-sm text-gray-600">{emp.position}</td>
                  <td className="py-4 pr-4">
                    <Badge variant={STATUS_BADGE_VARIANT[emp.status]}>
                      {emp.status.replace('-', ' ')}
                    </Badge>
                  </td>
                  <td className="py-4 text-sm text-gray-600">{formatDate(emp.hireDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile card layout */}
        <div className="md:hidden space-y-4">
          {filteredEmployees.map((emp) => (
            <div
              key={emp.id}
              onClick={() => openProfile(emp)}
              className="p-4 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {emp.firstName} {emp.lastName}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{emp.id}</p>
                  <p className="text-sm text-gray-600 mt-1">{emp.position}</p>
                  <p className="text-sm text-gray-500">{emp.department}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <Badge variant={STATUS_BADGE_VARIANT[emp.status]}>
                    {emp.status.replace('-', ' ')}
                  </Badge>
                  <span className="text-xs text-gray-500">{formatDate(emp.hireDate)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredEmployees.length === 0 && (
          <p className="py-12 text-center text-gray-500">No employees found.</p>
        )}
      </Card>

      {/* Profile modal */}
      <Modal
        open={profileModalOpen}
        onClose={closeProfile}
        title={selectedEmployee ? `${selectedEmployee.firstName} ${selectedEmployee.lastName}` : 'Employee Profile'}
        size="lg"
      >
        {selectedEmployee && (
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-700 font-semibold">
                {getInitials(selectedEmployee.firstName, selectedEmployee.lastName)}
              </div>
              <div>
                <p className="font-medium text-gray-900">{selectedEmployee.id}</p>
                <p className="text-sm text-gray-500">{selectedEmployee.email}</p>
                <span className="mt-2 inline-block">
                  <Badge variant={STATUS_BADGE_VARIANT[selectedEmployee.status]}>
                  {selectedEmployee.status.replace('-', ' ')}
                  </Badge>
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Contact & Address</h3>
              <div className="text-sm text-gray-600 space-y-1">
                <p>Phone: {selectedEmployee.phone}</p>
                <p>Address: {selectedEmployee.address}</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Employment Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-500">Department:</span>
                  <span className="ml-2 text-gray-900">{selectedEmployee.department}</span>
                </div>
                <div>
                  <span className="text-gray-500">Position:</span>
                  <span className="ml-2 text-gray-900">{selectedEmployee.position}</span>
                </div>
                <div>
                  <span className="text-gray-500">Hire Date:</span>
                  <span className="ml-2 text-gray-900">{formatDate(selectedEmployee.hireDate)}</span>
                </div>
                <div>
                  <span className="text-gray-500">Salary:</span>
                  <span className="ml-2 text-gray-900">{formatCurrency(selectedEmployee.salary)}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Documents</h3>
              {selectedEmployee.documents.length > 0 ? (
                <ul className="space-y-2">
                  {selectedEmployee.documents.map((doc, i) => (
                    <li
                      key={i}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-2 px-3 rounded-lg bg-gray-50 text-sm"
                    >
                      <span className="text-gray-900">{doc.name}</span>
                      <span className="text-gray-500 text-xs">
                        {doc.type} · {formatDate(doc.date)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">No documents on file.</p>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Add employee modal */}
      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add Employee"
        size="md"
      >
        <form onSubmit={handleAddEmployee} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
            <input
              name="firstName"
              type="text"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
            <input
              name="lastName"
              type="text"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              name="email"
              type="email"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <select
              name="department"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none bg-white"
            >
              <option value="">Select department</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
            <input
              name="position"
              type="text"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Add Employee
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
