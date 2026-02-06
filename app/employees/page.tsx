'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { BottomNav } from '@/components/bottom-nav'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Search,
  Plus,
  Download,
  Upload,
  MoreVertical,
  ChevronDown,
  Bell,
} from 'lucide-react'

// Mock employee data
const employeesData = [
  {
    id: 'EMP001',
    name: 'Chinedu Okafor',
    email: 'chinedu@company.ng',
    department: 'Engineering',
    bank: 'GTBank ****6789',
    salary: 850000,
    status: 'active',
    avatar: 'CO',
  },
  {
    id: 'EMP002',
    name: 'Amina Hassan',
    email: 'amina@company.ng',
    department: 'Marketing',
    bank: 'Access Bank ****3421',
    salary: 650000,
    status: 'active',
    avatar: 'AH',
  },
  {
    id: 'EMP003',
    name: 'Tunde Williams',
    email: 'tunde@company.ng',
    department: 'Sales',
    bank: 'Zenith Bank ****8901',
    salary: 700000,
    status: 'active',
    avatar: 'TW',
  },
  {
    id: 'EMP004',
    name: 'Blessing Adeyemi',
    email: 'blessing@company.ng',
    department: 'HR',
    bank: 'UBA ****2345',
    salary: 600000,
    status: 'active',
    avatar: 'BA',
  },
  {
    id: 'EMP005',
    name: 'Emeka Nwosu',
    email: 'emeka@company.ng',
    department: 'Finance',
    bank: 'First Bank ****5678',
    salary: 750000,
    status: 'inactive',
    avatar: 'EN',
  },
  {
    id: 'EMP006',
    name: 'Zainab Mohammed',
    email: 'zainab@company.ng',
    department: 'Engineering',
    bank: 'GTBank ****1234',
    salary: 900000,
    status: 'active',
    avatar: 'ZM',
  },
]

export default function EmployeesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDept, setSelectedDept] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())

  const filteredEmployees = employeesData.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesDept = selectedDept === 'all' || emp.department === selectedDept
    const matchesStatus = selectedStatus === 'all' || emp.status === selectedStatus

    return matchesSearch && matchesDept && matchesStatus
  })

  const departments = [
    'all',
    ...new Set(employeesData.map((e) => e.department)),
  ]
  const statuses = ['all', 'active', 'inactive']

  const toggleRow = (id: string) => {
    const newSelected = new Set(selectedRows)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedRows(newSelected)
  }

  const toggleAllRows = () => {
    if (selectedRows.size === filteredEmployees.length) {
      setSelectedRows(new Set())
    } else {
      setSelectedRows(new Set(filteredEmployees.map((e) => e.id)))
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <BottomNav />

      {/* Top bar */}
      <div className="border-b border-border bg-card sticky top-0 z-20">
        <div className="ml-0 flex h-16 items-center justify-between border-b border-border px-4 sm:px-6 lg:ml-64">
          <h1 className="text-lg font-semibold text-foreground">Employees</h1>
          <div className="flex items-center gap-4">
            <button className="relative rounded-full p-2 text-foreground/70 hover:bg-secondary hover:text-foreground transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-destructive" />
            </button>
            <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-foreground/70 hover:bg-secondary transition-colors">
              <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">
                AD
              </div>
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="ml-0 p-4 sm:p-6 lg:ml-64 pb-24 lg:pb-6">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground">Employees</h2>
          <p className="mt-2 text-foreground/70">Manage your team members</p>
        </div>

        {/* Action buttons */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Employee
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Upload className="h-4 w-4" />
              Import CSV
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="gap-2"
              title="Export"
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Search and filters */}
        <div className="mb-6 space-y-4 rounded-lg border border-border bg-card p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-foreground/40" />
            <Input
              placeholder="Search employees by name, email, or ID"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground/70">
                Department
              </label>
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept === 'all' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground/70">
                Status
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === 'all'
                      ? 'All Status'
                      : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Employees table */}
        <div className="rounded-lg border border-border bg-card overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-secondary/30">
              <tr>
                <th className="px-4 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={
                      selectedRows.size === filteredEmployees.length &&
                      filteredEmployees.length > 0
                    }
                    onChange={toggleAllRows}
                    className="rounded border-input"
                  />
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">
                  Employee
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">
                  Employee ID
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">
                  Department
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">
                  Bank Account
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">
                  Monthly Salary
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">
                  Status
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-foreground/70">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-b border-border hover:bg-secondary/30 transition-colors"
                >
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={selectedRows.has(employee.id)}
                      onChange={() => toggleRow(employee.id)}
                      className="rounded border-input"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">
                        {employee.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {employee.name}
                        </p>
                        <p className="text-sm text-foreground/60">
                          {employee.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground">
                    {employee.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground">
                    {employee.department}
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground/70">
                    {employee.bank}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-foreground">
                    ₦{employee.salary.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        employee.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {employee.status.charAt(0).toUpperCase() +
                        employee.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="rounded-lg p-2 text-foreground/70 hover:bg-secondary transition-colors">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-foreground/70">
          Showing {filteredEmployees.length} of {employeesData.length} employees
        </div>
      </div>
    </div>
  )
}
