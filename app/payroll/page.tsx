'use client'

import { Sidebar } from '@/components/sidebar'
import { BottomNav } from '@/components/bottom-nav'
import { Button } from '@/components/ui/button'
import { Bell, ChevronDown, Plus } from 'lucide-react'

export default function PayrollPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <BottomNav />

      {/* Top bar */}
      <div className="border-b border-border bg-card sticky top-0 z-20">
        <div className="ml-0 flex h-16 items-center justify-between border-b border-border px-4 sm:px-6 lg:ml-64">
          <h1 className="text-lg font-semibold text-foreground">Payroll</h1>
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
          <h2 className="text-3xl font-bold text-foreground">Payroll Management</h2>
          <p className="mt-2 text-foreground/70">
            Create and manage payroll runs for your team
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card p-8">
          <div className="flex flex-col items-center justify-center py-12">
            <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-4">
              <Plus className="h-8 w-8 text-primary" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-foreground">
              Create Your First Payroll Run
            </h3>
            <p className="mb-6 text-center text-foreground/70">
              Set up a new payroll cycle for your team
            </p>
            <Button>Start Payroll Run</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
