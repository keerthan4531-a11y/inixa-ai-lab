import React from 'react'
import { Globe, Smartphone, Bot, ArrowRight, Mail, CheckCircle2, Sparkles, Zap } from 'lucide-react'
import { navigate } from '../../router'
import { DoodleIcon } from '../../components/footer/DoodleCrewFooter'
import { DoodleCat } from '../../components/doodle/DoodleCat'

const SERVICE_TRACKS = [
  {
    id: 'web',
    title: 'Custom Websites & Web Apps',
    badge: 'LOWEST MARKET COST',
    accent: '#00ff87',
    shadow: '#be185d',
    icon: Globe,
    description:
      'High-speed startup websites, business portals, e-commerce storefronts, and interactive React/Vite dashboards engineered for instant load times.',
    deliverables: [
      'Responsive mobile-first UI (Liquid Glass / Modern)',
      'SEO setup, custom domain & cloud deployment',
      'Full source code ownership with zero lock-in',
    ],
  },
  {
    id: 'android',
    title: 'Native Android Applications',
    badge: 'KOTLIN & COMPOSE',
    accent: '#00d2ff',
    shadow: '#00ff87',
    icon: Smartphone,
    description:
      'Production-grade Android apps built with Kotlin & Jetpack Compose — from media players and utility tools to full client business apps.',
    deliverables: [
      'Smooth 120Hz native UI & offline-first storage',
      'Signed release APKs & Play Store / direct builds',
      'Zero-bloat performance tested on real hardware',
    ],
  },
  {
    id: 'ai',
    title: 'AI Agents & Automation',
    badge: 'RAG & MCP AGENTS',
    accent: '#ec4899',
    shadow: '#ffd23f',
    icon: Bot,
    description:
      'Custom AI chatbots, document-grounded RAG assistants, and automated business workflows powered by Gemini, DeepSeek, Claude, or local LLMs.',
    deliverables: [
      'Custom knowledge base & support AI bots',
      'MCP tool integrations (GitHub, Email, Notion, APIs)',
      'Cost-optimized token routing & rate-limit control',
    ],
  },
]

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="solutions"
      className="relative py-20 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Header */}
      <div className="text-center mb-12 sm:mb-14 relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-[#040a18] px-4 py-1.5 text-xs font-mono font-black uppercase tracking-widest text-[#00ff87] shadow-[3px_3px_0_#be185d] -rotate-1 mb-4">
          <DoodleIcon kind="bolt" size={14} />
          <span>SOLUTIONS &amp; WORK WITH US • B2B &amp; CLIENT BUILDS</span>
          <DoodleIcon kind="sparkle" size={14} />
        </div>

        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
          Build Your Website, App or AI{' '}
          <span className="text-[#00ff87] relative inline-block">
            At Lowest Market Cost
            <svg
              className="absolute -bottom-2 left-0 w-full h-3"
              viewBox="0 0 100 8"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M1 5 C10 1 16 7 25 4 S40 1 50 4 S66 7 75 4 S90 1 99 4"
                fill="none"
                stroke="#be185d"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>

        <p className="max-w-2xl mx-auto text-sm sm:text-base text-neutral-300 font-medium leading-relaxed">
          Alongside our 100% free flagship apps, INIXA partners with startups, founders, and businesses to deliver production websites, Android apps, and AI agents at unbeatable startup-friendly rates.
        </p>
      </div>

      {/* 3 Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 relative z-10 mb-10">
        {SERVICE_TRACKS.map((service) => {
          const Icon = service.icon
          return (
            <div
              key={service.id}
              className="doodle-card rounded-[28px] p-6 sm:p-7 flex flex-col justify-between"
              style={{ boxShadow: `6px 6px 0 ${service.shadow}` }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div
                    className="w-12 h-12 rounded-2xl bg-[#060e24] border-2 border-white flex items-center justify-center"
                    style={{ boxShadow: `3px 3px 0 ${service.accent}` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: service.accent }} />
                  </div>
                  <span
                    className="doodle-stamp text-[10px]"
                    style={{
                      borderColor: service.accent,
                      color: service.accent,
                      backgroundColor: `${service.accent}18`,
                    }}
                  >
                    {service.badge}
                  </span>
                </div>

                <h3 className="text-xl font-black text-white mb-2.5 tracking-tight">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-300 font-medium leading-relaxed mb-5">
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-neutral-200 font-semibold">
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: service.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="doodle-btn doodle-btn-outline w-full justify-center py-2.5 px-4 text-xs font-black text-white hover:text-[#00ff87]"
              >
                <span>Request Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )
        })}
      </div>

      {/* Bottom Partner / Inquiry Banner */}
      <div className="relative z-10 doodle-card rounded-[28px] p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="absolute -top-9 right-8 hidden sm:block pointer-events-auto">
          <DoodleCat pose="loaf" size={56} speech="Lowest rate, clean tech! 🚀" speechAlign="left" />
        </div>

        <div className="text-center lg:text-left space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-black uppercase text-[#ffd23f]">
            <Sparkles className="w-4 h-4" />
            <span>DIRECT WITH OUR 7-ENGINEER CREW • ZERO AGENCY MARKUP</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">
            Have an idea or business project? Let&apos;s ship it fast &amp; affordably.
          </h3>
          <p className="text-xs sm:text-sm text-neutral-300 font-medium">
            Talk directly to our developers — get a transparent, lowest-market-rate quote within 24 hours.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="doodle-btn doodle-btn-green px-6 py-3 text-xs sm:text-sm font-black text-[#020612]"
          >
            <Zap className="w-4 h-4" />
            <span>Get Low-Cost Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="mailto:inixa.official@gmail.com?subject=Project%20Inquiry%20-%20INIXA"
            className="doodle-btn doodle-btn-pink px-5 py-3 text-xs sm:text-sm font-black text-white"
          >
            <Mail className="w-4 h-4" />
            <span>inixa.official@gmail.com</span>
          </a>
        </div>
      </div>
    </section>
  )
}
