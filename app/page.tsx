'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, CheckCircle, Lock, Zap } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="text-xl font-bold text-primary">REMIT</div>
            </div>
            <div className="hidden gap-8 md:flex">
              <a href="#features" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#pricing" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                Pricing
              </a>
              <a href="#trust" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                Why REMIT
              </a>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild className="hidden sm:flex">
                <Link href="/signup">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            {/* Badge */}
            <div className="mb-8 flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm text-primary">
                <Zap className="h-4 w-4" />
                Built for Nigerian businesses
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Pay Your Team in 3 Clicks
            </h1>

            {/* Subheading */}
            <p className="mb-8 text-lg text-foreground/70 sm:text-xl">
              Simple payroll software for Nigerian small businesses. Setup in 5 minutes, flat pricing from{' '}
              <span className="font-semibold text-primary">₦2,500/month</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button size="lg" asChild className="text-base">
                <Link href="/signup">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base bg-transparent">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>

            {/* Trust Text */}
            <p className="mt-8 text-sm text-foreground/60">No credit card required • Cancel anytime</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-border py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Everything You Need to Manage Payroll
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              Built specifically for Nigerian businesses
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="group rounded-lg border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <Lock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">Multi-Level Approvals</h3>
              <p className="text-foreground/70">
                Bank-grade approval workflows ensure every payment is verified before processing
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group rounded-lg border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">Paystack Integration</h3>
              <p className="text-foreground/70">
                Secure bulk salary transfers directly to your employees' bank accounts
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group rounded-lg border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">Flat Pricing</h3>
              <p className="text-foreground/70">
                No per-employee fees, no hidden charges. Same price whether you have 5 or 100 employees
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="border-t border-border bg-secondary/30 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              Choose the plan that fits your business
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Starter Plan */}
            <div className="rounded-lg border border-border bg-card p-8 transition-all hover:shadow-md">
              <h3 className="mb-2 text-2xl font-bold text-foreground">Starter</h3>
              <p className="mb-6 text-foreground/70">Up to 10 employees</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">₦2,500</span>
                <span className="text-foreground/70">/month</span>
              </div>
              <Button className="w-full" asChild>
                <Link href="/signup?plan=starter">Get Started</Link>
              </Button>
              <ul className="mt-8 space-y-4">
                <li className="flex items-center gap-3 text-foreground/70">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Basic payroll management</span>
                </li>
                <li className="flex items-center gap-3 text-foreground/70">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Monthly reports</span>
                </li>
                <li className="flex items-center gap-3 text-foreground/70">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Email support</span>
                </li>
              </ul>
            </div>

            {/* Growth Plan */}
            <div className="relative rounded-lg border-2 border-primary bg-card p-8 shadow-lg shadow-primary/20 transition-all">
              <div className="absolute -top-4 left-4 bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground rounded-full">
                Most Popular
              </div>
              <h3 className="mb-2 text-2xl font-bold text-foreground">Growth</h3>
              <p className="mb-6 text-foreground/70">Up to 30 employees</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">₦5,000</span>
                <span className="text-foreground/70">/month</span>
              </div>
              <Button className="w-full" asChild>
                <Link href="/signup?plan=growth">Get Started</Link>
              </Button>
              <ul className="mt-8 space-y-4">
                <li className="flex items-center gap-3 text-foreground/70">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>All Starter features</span>
                </li>
                <li className="flex items-center gap-3 text-foreground/70">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Multi-level approvals</span>
                </li>
                <li className="flex items-center gap-3 text-foreground/70">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Priority support</span>
                </li>
                <li className="flex items-center gap-3 text-foreground/70">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Paystack integration</span>
                </li>
              </ul>
            </div>

            {/* Business Plan */}
            <div className="rounded-lg border border-border bg-card p-8 transition-all hover:shadow-md">
              <h3 className="mb-2 text-2xl font-bold text-foreground">Business</h3>
              <p className="mb-6 text-foreground/70">Up to 100 employees</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">₦10,000</span>
                <span className="text-foreground/70">/month</span>
              </div>
              <Button className="w-full" asChild>
                <Link href="/signup?plan=business">Get Started</Link>
              </Button>
              <ul className="mt-8 space-y-4">
                <li className="flex items-center gap-3 text-foreground/70">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>All Growth features</span>
                </li>
                <li className="flex items-center gap-3 text-foreground/70">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Advanced analytics</span>
                </li>
                <li className="flex items-center gap-3 text-foreground/70">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Dedicated support</span>
                </li>
                <li className="flex items-center gap-3 text-foreground/70">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Custom integrations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section id="trust" className="border-t border-border py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-border bg-primary/5 px-8 py-12 text-center sm:py-16">
            <h3 className="mb-4 text-xl font-semibold text-foreground">Trusted by Nigerian Businesses</h3>
            <p className="text-lg text-foreground/70">
              Built for Nigerian businesses • NDPR Compliant • Powered by Paystack
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="text-sm font-semibold text-foreground">Company</h4>
              <ul className="mt-4 space-y-2 text-sm text-foreground/70">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">Product</h4>
              <ul className="mt-4 space-y-2 text-sm text-foreground/70">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">Legal</h4>
              <ul className="mt-4 space-y-2 text-sm text-foreground/70">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Compliance</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">Connect</h4>
              <ul className="mt-4 space-y-2 text-sm text-foreground/70">
                <li><a href="#" className="hover:text-foreground transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8">
            <p className="text-center text-sm text-foreground/70">
              © 2026 REMIT. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
