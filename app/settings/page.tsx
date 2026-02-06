'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { BottomNav } from '@/components/bottom-nav'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Bell, ChevronDown, Lock, Mail } from 'lucide-react'

export default function SettingsPage() {
  const [fullName, setFullName] = useState('Ak David')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <BottomNav />

      {/* Top bar */}
      <div className="border-b border-border bg-card sticky top-0 z-20">
        <div className="ml-0 flex h-16 items-center justify-between border-b border-border px-4 sm:px-6 lg:ml-64">
          <h1 className="text-lg font-semibold text-foreground">Settings</h1>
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
          <h2 className="text-3xl font-bold text-foreground">Settings</h2>
          <p className="mt-2 text-foreground/70">
            Manage your account and company settings
          </p>
        </div>

        <div className="max-w-2xl space-y-6">
          {/* Account Settings */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="mb-6 text-lg font-semibold text-foreground flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              Account Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <Input defaultValue="admin@company.ng" disabled />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Full Name
                </label>
                <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
              </div>
              <Button>Save Changes</Button>
            </div>
          </div>

          {/* Security Settings */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="mb-6 text-lg font-semibold text-foreground flex items-center gap-2">
              <Lock className="h-5 w-5 text-primary" />
              Security
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Current Password
                </label>
                <Input type="password" placeholder="Enter current password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  New Password
                </label>
                <Input type="password" placeholder="Enter new password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Confirm New Password
                </label>
                <Input type="password" placeholder="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              </div>
              <Button>Update Password</Button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="rounded-lg border border-destructive bg-destructive/5 p-6">
            <h3 className="mb-2 text-lg font-semibold text-destructive">
              Danger Zone
            </h3>
            <p className="mb-4 text-sm text-foreground/70">
              This action cannot be undone
            </p>
            <Button variant="outline" className="text-destructive hover:bg-destructive/10 bg-transparent">
              Delete Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
