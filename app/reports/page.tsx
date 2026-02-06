'use client'

import { Sidebar } from '@/components/sidebar'
import { BottomNav } from '@/components/bottom-nav'
import { Button } from '@/components/ui/button'
import { Bell, ChevronDown, Download, FileText } from 'lucide-react'

const reports = [
  { id: 1, name: 'Monthly Payroll Report', month: 'December 2025', type: 'PDF' },
  { id: 2, name: 'Employee Tax Report', month: 'December 2025', type: 'Excel' },
  { id: 3, name: 'Payroll History', month: 'November 2025', type: 'PDF' },
]

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <BottomNav />

      {/* Top bar */}
      <div className="border-b border-border bg-card sticky top-0 z-20">
        <div className="ml-0 flex h-16 items-center justify-between border-b border-border px-4 sm:px-6 lg:ml-64">
          <h1 className="text-lg font-semibold text-foreground">Reports</h1>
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
          <h2 className="text-3xl font-bold text-foreground">Reports</h2>
          <p className="mt-2 text-foreground/70">
            Access your payroll and compliance reports
          </p>
        </div>

        <div className="space-y-3 rounded-lg border border-border bg-card overflow-hidden">
          {reports.map((report) => (
            <div
              key={report.id}
              className="flex flex-col items-start justify-between gap-4 border-b border-border p-6 last:border-b-0 hover:bg-secondary/30 transition-colors sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {report.name}
                  </h3>
                  <p className="text-sm text-foreground/70">
                    {report.month} • {report.type}
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Download className="h-4 w-4" />
                Download
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
