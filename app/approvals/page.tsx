'use client'

import { Sidebar } from '@/components/sidebar'
import { BottomNav } from '@/components/bottom-nav'
import { Bell, ChevronDown, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

const pendingApprovals = [
  {
    id: 1,
    title: 'Mid-Month Bonus Run',
    amount: 450000,
    employees: 47,
    date: '5 hours ago',
  },
  {
    id: 2,
    title: 'Salary Adjustment - Chinedu',
    amount: 50000,
    employees: 1,
    date: '1 day ago',
  },
]

export default function ApprovalsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <BottomNav />

      {/* Top bar */}
      <div className="border-b border-border bg-card sticky top-0 z-20">
        <div className="ml-0 flex h-16 items-center justify-between border-b border-border px-4 sm:px-6 lg:ml-64">
          <h1 className="text-lg font-semibold text-foreground">Approvals</h1>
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
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground">Pending Approvals</h2>
          <p className="mt-2 text-foreground/70">
            Review and approve payroll transactions
          </p>
        </div>

        <div className="space-y-4">
          {pendingApprovals.map((approval) => (
            <div
              key={approval.id}
              className="rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="h-5 w-5 text-amber-600" />
                    <h3 className="font-semibold text-foreground">
                      {approval.title}
                    </h3>
                  </div>
                  <p className="text-sm text-foreground/70">
                    {approval.employees} employees • {approval.date}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-3 sm:items-end">
                  <p className="text-lg font-bold text-foreground">
                    ₦{(approval.amount / 1000000).toFixed(2)}M
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      Reject
                    </Button>
                    <Button size="sm">
                      Approve
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
