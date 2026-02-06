'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Sidebar } from '@/components/sidebar'
import { BottomNav } from '@/components/bottom-nav'
import { Button } from '@/components/ui/button'
import {
  Users,
  AlertCircle,
  TrendingUp,
  Wallet,
  Bell,
  ChevronDown,
  ArrowUpRight,
  ArrowDownLeft,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

// Mock data for chart
const chartData = [
  { month: 'Jan', amount: 6000000 },
  { month: 'Feb', amount: 6500000 },
  { month: 'Mar', amount: 7200000 },
  { month: 'Apr', amount: 8000000 },
  { month: 'May', amount: 8200000 },
  { month: 'Jun', amount: 8450000 },
]

// Mock activity data
const activityData = [
  {
    id: 1,
    title: 'January 2026 Salary',
    status: 'approved',
    amount: 8200000,
    time: '2 hours ago',
  },
  {
    id: 2,
    title: 'Mid-Month Bonus',
    status: 'pending',
    amount: 450000,
    time: '5 hours ago',
  },
  {
    id: 3,
    title: 'December 2025 Salary',
    status: 'completed',
    amount: 7900000,
    time: '30 days ago',
  },
]

const StatCard = ({
  icon: Icon,
  title,
  value,
  change,
  changeType,
}: {
  icon: any
  title: string
  value: string
  change?: string
  changeType?: 'up' | 'down'
}) => (
  <div className="rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-foreground/70 mb-2">{title}</p>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        {change && (
          <div className="mt-2 flex items-center gap-1">
            {changeType === 'up' ? (
              <ArrowUpRight className="h-4 w-4 text-green-600" />
            ) : (
              <ArrowDownLeft className="h-4 w-4 text-red-600" />
            )}
            <span
              className={
                changeType === 'up' ? 'text-green-600 text-sm' : 'text-red-600 text-sm'
              }
            >
              {change}
            </span>
          </div>
        )}
      </div>
      <div className="rounded-lg bg-primary/10 p-3">
        <Icon className="h-6 w-6 text-primary" />
      </div>
    </div>
  </div>
)

export default function DashboardPage() {
  const router = useRouter()

  useEffect(() => {
    const authenticated = sessionStorage.getItem('authenticated')
    if (!authenticated) {
      router.push('/login')
    }
  }, [router])

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <BottomNav />

      {/* Top bar */}
      <div className="border-b border-border bg-card sticky top-0 z-20">
        <div className="ml-0 flex h-16 items-center justify-between border-b border-border px-4 sm:px-6 lg:ml-64">
          <h1 className="text-lg font-semibold text-foreground">Dashboard</h1>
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
        {/* Welcome section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground">Welcome back, Ak David</h2>
          <p className="mt-2 text-foreground/70">
            Here's what's happening with your business today
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Users}
            title="Total Employees"
            value="47"
            change="+5 this month"
            changeType="up"
          />
          <StatCard
            icon={AlertCircle}
            title="Pending Approvals"
            value="2"
            change="Action needed"
            changeType="down"
          />
          <StatCard
            icon={Wallet}
            title="This Month's Payroll"
            value="₦8.45M"
            change="vs last month"
            changeType="up"
          />
          <StatCard
            icon={TrendingUp}
            title="Paystack Balance"
            value="₦12.30M"
            change="Available"
            changeType="up"
          />
        </div>

        {/* Chart Section */}
        <div className="mb-8 rounded-lg border border-border bg-card p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground">Monthly Payroll Trend</h3>
            <p className="mt-1 text-sm text-foreground/70">
              Last 6 months payroll disbursements
            </p>
          </div>
          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--foreground)/0.7)" />
                <YAxis stroke="hsl(var(--foreground)/0.7)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.5rem',
                  }}
                  formatter={(value: any) => `₦${(value / 1000000).toFixed(1)}M`}
                />
                <Bar dataKey="amount" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
            <Link href="/approvals" className="text-sm text-primary hover:text-primary/90">
              View all
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground/70">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground/70">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground/70">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground/70">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {activityData.map((activity) => (
                  <tr
                    key={activity.id}
                    className="border-b border-border hover:bg-secondary/50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm text-foreground">
                      {activity.title}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                          activity.status === 'approved'
                            ? 'bg-green-100 text-green-700'
                            : activity.status === 'pending'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {activity.status.charAt(0).toUpperCase() +
                          activity.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-foreground">
                      ₦{(activity.amount / 1000000).toFixed(1)}M
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground/70">
                      {activity.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
