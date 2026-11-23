import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import {
  ShoppingCart,
  BarChart3,
  Lock,
  CheckCircle2,
  Store,
  Users,
  TrendingUp,
  Shield,
  Zap,
  FileText,
  ArrowRight,
  Play,
  Star,
  Sparkles,
  Plus,
} from 'lucide-react'
import logoP from '@/assets/logo_p_transparent.png'
import { testimonials } from '@/data/testimonials'
import { subscriptionPlanAPI } from '@/services/api'
import { landingBenefits } from '@/data/landingBenefits'

function SimpleBenefitCard({ card }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="overflow-hidden rounded-xl border">
        <img
          src={card.image}
          alt={card.title}
          className="h-48 w-full object-cover"
        />

        <div className="space-y-2 p-4">
          <p className="text-sm">{card.category}</p>
          <h3 className="text-xl font-bold">{card.title}</h3>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="font-medium text-blue-600 hover:underline dark:text-blue-300 cursor-pointer"
          >
            View details →
          </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4"
          onClick={() => setOpen(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={card.title}
            className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-xl bg-white p-6 text-slate-900 dark:bg-slate-900 dark:text-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold ">{card.category}</p>
                <h3 className="text-2xl font-bold">{card.title}</h3>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close details"
                className="text-2xl cursor-pointer"
              >
                ×
              </button>
            </div>

            <img
              src={card.image}
              alt={card.title}
              className="h-56 w-full rounded-lg object-cover"
            />

            <p>{card.description}</p>

            <div className="grid gap-3 sm:grid-cols-2">
              {card.details.map((detail) => (
                <div key={detail.title} className="rounded-lg border p-3">
                  <h4 className="font-semibold">{detail.title}</h4>
                  <p className="text-sm">{detail.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  )
}

function SimpleBenefitsGrid({ cards }) {
  return (

    <>
      {/* {console.log(cards)} */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
        {cards.map((card) =>
          <SimpleBenefitCard key={card.category} card={card} />
        )
        }
      </div>
    </>
  )
}

function PlatformPreviewItem({ item }) {
  return (
    <div className="grid items-center gap-6 lg:grid-cols-3">
      <div>
        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
          {item.role}
        </p>

        <h3 className="mt-2 text-2xl font-bold">{item.title}</h3>

        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {item.description}
        </p>
      </div>

      <img
        src={item.image}
        alt={item.title}
        className="w-full rounded-xl border lg:col-span-2"
      />
    </div>
  )
}

function SimplePricingCard({ plan, onStart }) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-xl border p-6">
      {plan.popular && (
        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
          Most Popular
        </p>
      )}

      <h3 className="text-2xl font-bold">{plan.name}</h3>

      <p>
        <span className="text-3xl font-bold">{plan.price}</span>
        <span>{plan.period}</span>
      </p>

      <ul className="flex-1 list-disc space-y-2 pl-5">
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onStart}
        className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white cursor-pointer"
      >
        Get Started
      </button>
    </article>
  )
}

function WhyUsCard({ item }) {
  const Icon = item.icon

  return (
    <article className="rounded-2xl border border-slate-200 bg-white/70 p-6 dark:border-white/10 dark:bg-white/[0.03]">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10">
        <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
      </div>
      <h3 className="mb-1.5 text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
    </article>
  )
}

function SimpleTestimonials({ testimonials }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((testimonial) => (
        <figure
          key={testimonial.name}
          className="flex flex-col justify-between rounded-2xl border border-slate-200 border-l-4 border-l-blue-500 bg-slate-50 p-6 shadow-sm dark:border-slate-700 dark:border-l-blue-400 dark:bg-slate-900"
        >
          <blockquote className="leading-relaxed text-slate-700 dark:text-slate-200">
            “{testimonial.content}”
          </blockquote>

          <figcaption className="mt-5">
            <p className="font-semibold text-slate-900 dark:text-white">
              {testimonial.name}
            </p>
            <p className="mt-1 text-sm text-blue-700 dark:text-blue-300">
              {testimonial.role}, {testimonial.company}
            </p>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

const LandingPage = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(-1)
  const [pricingPlans, setPricingPlans] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    subscriptionPlanAPI.getAll()
      .then((plans) => {
        const active = (plans || []).filter((p) => p.active).sort((a, b) => a.price - b.price)
        setPricingPlans(
          active.map((plan, index) => ({
            name: plan.name,
            price: `₹${plan.price.toLocaleString()}`,
            period: '/month',
            popular: index === 1 || (active.length === 1 && index === 0),
            features: (plan.features || '').split(',').map((f) => f.trim()).filter(Boolean),
          }))
        )
      })
      .catch((error) => console.error('Error fetching pricing plans:', error))
  }, [])

  const features = [
    {
      icon: ShoppingCart,
      title: 'Fast Checkout',
      description: 'Streamlined checkout process for faster transactions',
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Get instant insights into your business performance',
    },
    {
      icon: Lock,
      title: 'Secure Access',
      description: 'Enterprise-grade security for your data',
    },
    {
      icon: CheckCircle2,
      title: 'GST Ready',
      description: 'Compliant with tax regulations and reporting',
    },
  ]

  const faqs = [
    {
      category: 'HOW IT WORKS',
      question: 'Okay, how does Bilix actually work?',
      answer: "Install Bilix on your billing counter, add your products once, and you're scanning and charging customers within the hour. Inventory, receipts, and reports update in real time across every connected device.",
    },
    {
      category: 'SPEED',
      question: 'How fast is checkout, really?',
      answer: 'Barcode scans register in under a second and payments settle instantly over UPI, card, or cash. Most stores cut their average checkout time by more than half in the first week.',
    },
    {
      category: 'SCALE',
      question: 'Can it handle more than one store?',
      answer: 'Yes — Bilix is built for chains. Manage pricing, stock transfers, and staff across every branch from one dashboard, whether you run 2 stores or 200.',
    },
    {
      category: 'OFFLINE',
      question: 'What happens if the internet drops?',
      answer: 'Nothing stops. Bilix keeps billing locally on the terminal and automatically syncs every transaction to the cloud the moment connection is restored — no lost sales, no manual reconciliation.',
    },
    {
      category: 'ONBOARDING',
      question: 'What if my team has never used a POS before?',
      answer: "The interface is built to be learned in minutes, not days, and every plan includes onboarding support. Most cashiers are comfortable running the counter solo on day one.",
    },
  ]

  // Public video files loop including 21117-315137086_large.mp4
  const videos = ['/zs-supermarket-bg.mp4', '/videoKaif.mp4', '/21117-315137086_large.mp4']
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)

  const handleVideoEnded = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videos.length)
  }

  return (
    <div className="landing-density min-h-screen bg-[#F8FAFE] dark:bg-[#0F1729] text-slate-900 dark:text-slate-100 selection:bg-blue-800 selection:text-white transition-colors">
      <Navbar />

      {/* Hero Section with Full-Screen Video Background - Fill Entire Window (100vh) */}
      <section className="relative h-screen w-full flex flex-col justify-center overflow-hidden bg-[#F8FAFE] dark:bg-black text-slate-900 dark:text-white transition-colors">
        {/* Background Video Layer - 100% Untouched Original Video Colors */}
        <div className="absolute inset-0 z-0">
          <video
            key={currentVideoIndex}
            src={videos[currentVideoIndex]}
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnded}
            className="w-full h-full object-cover"
          />
          {/* Text Readability Shadow - just a light tint in light mode (video stays visible), dark scrim in dark mode */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-white/10 to-transparent dark:from-black/75 dark:via-black/25 dark:to-transparent pointer-events-none"></div>
        </div>

        {/* Hero Content - Left Aligned */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 w-full text-left space-y-6 pt-16">
          {/* Main Headline */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold  text-white-900 dark:text-slate-100 tracking-tight leading-[1.05] max-w-3xl drop-shadow-lg">
            Retail & Supermarket <br className="hidden sm:block" />
            billing software
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-900 dark:text-slate-100 max-w-xl leading-relaxed font-medium [text-shadow:0_1px_16px_rgb(255_255_255_/_85%),0_1px_4px_rgb(255_255_255_/_90%)] dark:[text-shadow:0_1px_12px_rgb(0_0_0_/_70%)]">
            Run your retail store,
            supermarket,
            or mall effortlessly by streamlining
            every aspect of your business — from instant checkouts to multi-store inventory.
          </p>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={() => navigate('/auth/register')}
              className="cursor-pointer bg-blue-800 hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase px-8 py-4 rounded-full shadow-2xl shadow-blue-800/40 hover:scale-105 transition-all"
            >
              GETTING STARTED
            </button>
            <button
              onClick={() => navigate('/auth/login')}
              className="cursor-pointer bg-white/70 hover:bg-white text-slate-900 border border-black/10 dark:bg-black/70 dark:hover:bg-black dark:text-white dark:border-white/30 font-extrabold text-xs sm:text-sm tracking-wider uppercase px-8 py-4 rounded-full backdrop-blur-md hover:scale-105 transition-all"
            >
              REQUEST A DEMO
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Section — Pure Light Off-White Theme Carousel (#FAFAFD) */}
      <section id="features" className="py-24 bg-[#FAFAFD] dark:bg-slate-900 text-slate-900 dark:text-white relative overflow-hidden transition-colors border-t border-slate-200/60">

        <div className="max-w-4xl mx-auto px-4 text-center mb-6 relative z-10">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-800 bg-blue-100/90 border border-blue-200 px-4 py-1.5 rounded-full mb-4 shadow-sm">
            EXPLORE POS BENEFITS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.2] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Benefits of Bilix as your
            <br />
            <em>supermarket billing POS</em>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base md:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
            Everything you need to streamline checkouts, eliminate queues, and manage your supermarket or retail stores efficiently.
          </p>
        </div>

        <SimpleBenefitsGrid cards={landingBenefits} />
      </section>

      {/* Platform Preview Section — real screenshots of the actual product, not mockups */}
      <section id="platform-preview" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F0F4FB] dark:bg-[#0C1424] transition-colors">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span
              className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-700 dark:text-blue-300 bg-blue-500/10 border border-blue-500/30 px-4 py-1.5 rounded-full mb-4"
              style={{ fontFamily: "'JetBrains Mono', 'Monaco', monospace" }}
            >
              SEE IT IN ACTION
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-4">
              One platform, built for every role
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              From the billing counter to the boardroom — every screen in Bilix is designed for the person actually using it.
            </p>
          </div>

          {(() => {
            const rolePreviews = [
              {
                image: '/SuperAdmin.png',
                role: 'SUPER ADMIN',
                title: 'Company-wide visibility and control',
                description: 'Monitor stores, sales, refunds, subscriptions, staff access, and platform health from one secure command center with clear system-wide controls.',
              },
              {
                image: '/cashierPage.png',
                role: 'CASHIER',
                title: 'Billing counter, built for speed',
                description: "Scan, discount, and checkout in seconds — cash, card, or UPI, all from one screen. Stock levels update the moment an order is placed.",
              },
              {
                image: '/managerPage.png',
                role: 'BRANCH MANAGER',
                title: 'The live pulse of one branch',
                description: "Track today’s sales, active staff, refunds, inventory, and payment mix in real time, with a branch-level revenue trend at a glance.",
              },
              {
                image: '/StoreAdminPage.png',
                role: 'STORE ADMIN',
                title: 'The full business, at a glance',
                description: 'Every branch, product, employee, customer, and report is connected in one workspace, so decisions come from live data instead of spreadsheets.',
              },
            ]
            const [activeRole, setActiveRole] = React.useState(0)
            const item = rolePreviews[activeRole]
            return (
              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" role="tablist" aria-label="Bilix platform roles">
                  {rolePreviews.map((role, index) => (
                    <button
                      key={role.role}
                      type="button"
                      role="tab"
                      aria-selected={activeRole === index}
                      onClick={() => setActiveRole(index)}
                      className={`group rounded-xl border p-3 text-left transition-all duration-300 ${activeRole === index ? 'border-blue-500 bg-blue-600 text-white shadow-xl shadow-blue-500/25' : 'border-slate-200 bg-white/80 text-slate-700 hover:-translate-y-1 hover:border-blue-300 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200'}`}
                    >
                      <span className={`mb-2 block size-2.5 rounded-full ring-4 ${activeRole === index ? 'bg-white ring-white/20' : 'bg-blue-500 ring-blue-500/10'}`} />
                      <span className="block text-xs font-black tracking-widest">{role.role}</span>
                      <span className={`mt-1 block text-xs ${activeRole === index ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>Explore workspace</span>
                    </button>
                  ))}
                </div>
                <PlatformPreviewItem item={item} />
              </div>
            )
          })()}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F0F4FB] dark:bg-[#0C1424] transition-colors">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span
              className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-700 dark:text-blue-300 bg-blue-500/10 border border-blue-500/30 px-4 py-1.5 rounded-full mb-4"
              style={{ fontFamily: "'JetBrains Mono', 'Monaco', monospace" }}
            >
              PRICING
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Choose the plan that best fits your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <SimplePricingCard key={plan.name} plan={plan} onStart={() => navigate('/auth/register')} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#E9EFFA] dark:bg-[#0A101E] transition-colors">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span
              className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-700 dark:text-blue-300 bg-blue-500/10 border border-blue-500/30 px-4 py-1.5 rounded-full mb-4"
              style={{ fontFamily: "'JetBrains Mono', 'Monaco', monospace" }}
            >
              WHY BILIX
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-4">
              Why teams switch to Bilix
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              No pricing tricks, no fine print — just the things most other POS platforms make you live without.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: 'No Setup Fees',
                description: 'Start billing today with a clear workflow, guided onboarding, and no surprise setup charges standing between your team and the first sale.',
              },
              {
                icon: Shield,
                title: 'Works Without Internet',
                description: "Keep serving customers through brief outages. Bilix keeps the counter moving and synchronizes transactions when the connection returns.",
              },
              {
                icon: Store,
                title: 'Built for Chains from Day One',
                description: 'Run a single shop or a growing network from one dashboard, with branch-level permissions, inventory visibility, and reporting built in.',
              },
              {
                icon: Users,
                title: 'Real Human Support',
                description: "Get practical help from a real person when you need it, with support that understands retail operations and checkout workflows.",
              },
            ].map((item) => <WhyUsCard key={item.title} item={item} />)}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#E2E9F7] dark:bg-[#080D19] overflow-hidden transition-colors">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Trusted by businesses worldwide
            </p>
          </div>
        </div>

        <SimpleTestimonials testimonials={testimonials} />
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-blue-50 px-4 py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Everything you need to know before you switch to Bilix.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index

              return (
                <div
                  key={faq.question}
                  className={`rounded-xl border bg-white dark:bg-slate-900 ${isOpen ? 'border-blue-500' : 'border-slate-200 dark:border-slate-700'
                    }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left font-semibold text-slate-900 dark:text-white"
                  >
                    {faq.question}
                    <span aria-hidden="true" className="text-xl text-blue-600 dark:text-blue-400">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="px-4 pb-4 leading-relaxed text-slate-600 dark:text-slate-400">
                      {faq.answer}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-blue-800 dark:from-blue-800 dark:to-slate-950 overflow-hidden">
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-blue-100 mb-10 max-w-xl mx-auto">
            Join thousands of retail stores and supermarkets using Bilix to streamline operations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/auth/register"
              className="bg-white text-blue-700 hover:bg-blue-50 font-extrabold text-base px-6 py-3.5 rounded-full shadow-xl hover:scale-105 transition-all"
            >
              Start Free Trial
            </Link>
            <a
              href="#contact"
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-700 font-extrabold text-base px-6 py-3.5 rounded-full"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-slate-200 bg-blue-50 px-4 py-8 dark:border-slate-800 dark:bg-slate-950"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <img
                src="/bilix_logo.png"
                alt=""
                className="h-8 w-8 rounded-lg bg-black object-contain"
              />
              <span className="text-lg font-bold">Bilix</span>
            </div>

            <nav
              aria-label="Footer"
              className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-300"
            >
              <a href="#features" className="hover:underline">Features</a>
              <a href="#pricing" className="hover:underline">Pricing</a>
              <a href="#testimonials" className="hover:underline">Testimonials</a>
              <a href="#faq" className="hover:underline">FAQ</a>
              <Link to="/auth/register" className="hover:underline">Sign Up</Link>
              <Link to="/auth/login" className="hover:underline">Login</Link>
            </nav>
          </div>

          <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">
            © 2026 Bilix POS System. All rights reserved.
          </p>
        </div>
        <div
          aria-hidden="true"
          className="mt-6 select-none text-left text-[22vw] font-black leading-none tracking-tight text-slate-900/5 dark:text-white/5"
        >
          Bilix
        </div>

      </footer>
    </div>
  )
}

export default LandingPage
