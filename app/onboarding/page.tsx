'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CheckCircle, ArrowRight } from 'lucide-react'

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [user, setUser] = useState<any>(null)
  const [formData, setFormData] = useState({
    registrationNumber: '',
    industry: '',
    employeeCount: '',
    paystackEmail: '',
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const userData = sessionStorage.getItem('user')
    if (!userData) {
      router.push('/signup')
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    }
  }

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleComplete = async () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      sessionStorage.setItem('setupComplete', 'true')
      router.push('/dashboard')
    }, 1000)
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
            <CheckCircle className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            Complete Your Setup
          </h1>
          <p className="mt-2 text-lg text-foreground/70">
            Step {step} of 3 - Let's get your payroll ready
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12 flex gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= step ? 'bg-primary' : 'bg-border'
              }`}
            />
          ))}
        </div>

        {/* Step 1 - Company Details */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-8">
              <h2 className="mb-6 text-2xl font-bold text-foreground">Company Information</h2>
              
              <div className="space-y-5">
                <div>
                  <label htmlFor="registrationNumber" className="block text-sm font-medium text-foreground mb-2">
                    CAC Registration Number
                  </label>
                  <Input
                    id="registrationNumber"
                    name="registrationNumber"
                    type="text"
                    placeholder="e.g., RC12345678"
                    value={formData.registrationNumber}
                    onChange={handleChange}
                  />
                  <p className="mt-2 text-xs text-foreground/60">
                    Your company's Corporate Affairs Commission registration number
                  </p>
                </div>

                <div>
                  <label htmlFor="industry" className="block text-sm font-medium text-foreground mb-2">
                    Industry
                  </label>
                  <select
                    id="industry"
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">Select industry</option>
                    <option value="technology">Technology</option>
                    <option value="finance">Finance</option>
                    <option value="retail">Retail</option>
                    <option value="manufacturing">Manufacturing</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="education">Education</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="employeeCount" className="block text-sm font-medium text-foreground mb-2">
                    Number of Employees
                  </label>
                  <Input
                    id="employeeCount"
                    name="employeeCount"
                    type="number"
                    placeholder="e.g., 25"
                    value={formData.employeeCount}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 - Payment Setup */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-8">
              <h2 className="mb-6 text-2xl font-bold text-foreground">Paystack Integration</h2>
              
              <div className="mb-6 rounded-lg bg-primary/5 border border-primary/20 p-4">
                <p className="text-sm text-foreground/70">
                  We use Paystack to securely transfer salaries to your employees' bank accounts. You'll be able to connect your Paystack account in the next step.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label htmlFor="paystackEmail" className="block text-sm font-medium text-foreground mb-2">
                    Paystack Account Email
                  </label>
                  <Input
                    id="paystackEmail"
                    name="paystackEmail"
                    type="email"
                    placeholder="your.paystack@email.com"
                    value={formData.paystackEmail}
                    onChange={handleChange}
                  />
                  <p className="mt-2 text-xs text-foreground/60">
                    The email address associated with your Paystack account
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-lg border border-border bg-secondary/30 p-6">
                <h3 className="mb-4 font-semibold text-foreground">Why Paystack?</h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    Instant salary transfers to any Nigerian bank
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    Bank-grade security and encryption
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    24/7 transaction monitoring
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Step 3 - Review */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-8">
              <h2 className="mb-6 text-2xl font-bold text-foreground">Review Your Setup</h2>
              
              <div className="space-y-4">
                <div className="border-b border-border pb-4">
                  <p className="text-sm text-foreground/70 mb-1">Company Name</p>
                  <p className="font-semibold text-foreground">{user.companyName}</p>
                </div>
                <div className="border-b border-border pb-4">
                  <p className="text-sm text-foreground/70 mb-1">Email</p>
                  <p className="font-semibold text-foreground">{user.email}</p>
                </div>
                <div className="border-b border-border pb-4">
                  <p className="text-sm text-foreground/70 mb-1">Selected Plan</p>
                  <p className="font-semibold text-foreground capitalize">{user.plan}</p>
                </div>
                <div className="border-b border-border pb-4">
                  <p className="text-sm text-foreground/70 mb-1">Industry</p>
                  <p className="font-semibold text-foreground capitalize">{formData.industry || 'Not specified'}</p>
                </div>
                <div>
                  <p className="text-sm text-foreground/70 mb-1">Employee Count</p>
                  <p className="font-semibold text-foreground">{formData.employeeCount || 'Not specified'}</p>
                </div>
              </div>

              <div className="mt-8 rounded-lg bg-primary/5 border border-primary/20 p-4">
                <p className="text-sm text-foreground/70">
                  Everything looks good! Click "Complete Setup" to start managing your payroll.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-12 flex gap-4 justify-between">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={step === 1}
          >
            Previous
          </Button>

          {step < 3 ? (
            <Button onClick={handleNext} className="gap-2">
              Next
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              disabled={loading}
              className="gap-2"
            >
              {loading ? 'Completing...' : 'Complete Setup'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
