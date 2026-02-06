'use client'

import React from "react"

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Lock } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    }
    if (!formData.password) {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      // Store session for demo
      sessionStorage.setItem('authenticated', 'true')
      router.push('/dashboard')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Back to landing */}
      <div className="border-b border-border bg-background/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => router.back()}
            className="inline-flex h-12 items-center gap-2 text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        </div>
      </div>

      <div className="flex min-h-screen flex-col lg:flex-row">
        {/* Left side - Info (Hidden on mobile) */}
        <div className="hidden lg:flex flex-1 items-center justify-center bg-primary/5 px-8 py-12">
          <div className="max-w-md">
            <div className="mb-8 inline-flex rounded-lg bg-primary/10 p-4">
              <Lock className="h-8 w-8 text-primary" />
            </div>
            <h2 className="mb-6 text-3xl font-bold text-foreground">
              Welcome back
            </h2>
            <p className="mb-8 text-lg text-foreground/70">
              Sign in to access your REMIT dashboard and manage your payroll
            </p>
            <div className="space-y-4 border-t border-border pt-8">
              <p className="text-sm text-foreground/70">
                <span className="font-semibold text-foreground">Secure Login</span>
              </p>
              <p className="text-sm text-foreground/70">
                Your payroll data is encrypted and protected with bank-grade security
              </p>
            </div>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="w-full max-w-md">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground">Sign In</h1>
              <p className="mt-2 text-foreground/70">
                Access your REMIT account
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@company.ng"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'border-destructive' : ''}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-destructive">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-medium text-foreground">
                    Password
                  </label>
                  <a href="#" className="text-sm text-primary hover:text-primary/90">
                    Forgot?
                  </a>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? 'border-destructive' : ''}
                />
                {errors.password && (
                  <p className="mt-1 text-sm text-destructive">{errors.password}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            {/* Sign Up Link */}
            <p className="mt-6 text-center text-sm text-foreground/70">
              Don't have an account?{' '}
              <Link href="/signup" className="font-semibold text-primary hover:text-primary/90">
                Sign up for free
              </Link>
            </p>

            {/* Demo info */}
            <div className="mt-8 rounded-lg bg-secondary/50 p-4 border border-border">
              <p className="text-sm text-foreground/70">
                <span className="font-semibold text-foreground">Demo account:</span>
              </p>
              <p className="text-xs text-foreground/60 mt-2">
                Email: demo@company.ng<br />
                Password: demo1234
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
