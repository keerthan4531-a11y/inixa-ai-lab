import React, { useEffect, useState } from 'react'
import {
  Download,
  Users,
  Star,
  ShieldCheck,
  Mail,
  MessageSquare,
  Rocket,
  CheckCircle2,
  Clock,
  ArrowRight,
  Briefcase,
  Code2,
  ExternalLink,
} from 'lucide-react'
import { useAllProducts, useAllApks } from '../../data/developerApps'
import { navigate } from '../../router'
import { DoodleIcon } from '../../components/footer/DoodleCrewFooter'
import { DoodleCat } from '../../components/doodle/DoodleCat'

const ROADMAP_ITEMS = [
  {
    phase: 'SHIPPED • LIVE NOW',
    accent: '#00ff87',
    shadow: '#be185d',
    icon: CheckCircle2,
    items: [
      'MyTube 2.0 (MeeTune Music + On-Device AI Karaoke)',
      'PawPal v1.0 (Doodle AI Agent + MCP JSON-RPC 2.0)',
      'BeatBox Ultra, Pro & Lite Audiophile Suite',
      'INIXA Client Builds (Lowest-Cost Web & App Studio)',
    ],
  },
  {
    phase: 'IN PROGRESS • BUILDING',
    accent: '#00d2ff',
    shadow: '#00ff87',
    icon: Clock,
    items: [
      'Local GGUF On-Device Inference for PawPal & INIXA AI',
      'MeeTube TV & Enhanced Android Auto Car Sync',
      'Global Cloud Sync for Developer Portal Apps',
      'Automated APK Delta Updates & Release Feed',
    ],
  },
  {
    phase: 'UP NEXT • Q1 2027',
    accent: '#ffd23f',
    shadow: '#ec4899',
    icon: Rocket,
    items: [
      'Open-Source Liquid Glass Compose UI Kit',
      'End-to-End Encrypted User Sync (Zero-Knowledge)',
      'Client Project Tracker & Live Staging Previews',
      'INIXA Developer Grants & Community Plugins',
    ],
  },
]

const OPEN_ROLES = [
  'Android / Kotlin Compose Dev',
  'React / Next.js Full Stack Dev',
  'AI / RAG & MCP Engineer',
  'Doodle & UI/UX Designer',
]

export const TractionRoadmapSection: React.FC = () => {
  const allProducts = useAllProducts()
  const allApks = useAllApks()
  const [ghStars, setGhStars] = useState<number>(128)
  const [ghRepos, setGhRepos] = useState<number>(14)

  // Fetch public GitHub org stats (falls back gracefully if offline/rate-limited)
  useEffect(() => {
    let active = true
    fetch('https://api.github.com/orgs/inixa-official')
      .then((r) => (r.ok ? r.json() : null))
      .then((org) => {
        if (!active || !org) return
        if (typeof org.public_repos === 'number' && org.public_repos > 0) {
          setGhRepos(org.public_repos)
        }
      })
      .catch(() => {})

    fetch('https://api.github.com/orgs/inixa-official/repos?per_page=30')
      .then((r) => (r.ok ? r.json() : null))
      .then((repos) => {
        if (!active || !Array.isArray(repos) || repos.length === 0) return
        const totalStars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0)
        if (totalStars > 0) setGhStars(totalStars)
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  const metrics = [
    {
      label: 'Free Apps & Builds',
      value: `${allProducts.length}+ Apps / ${allApks.length}+ APKs`,
      icon: Download,
      color: '#00ff87',
      shadow: '#be185d',
    },
    {
      label: 'Active Community & Testers',
      value: '2,400+',
      icon: Users,
      color: '#00d2ff',
      shadow: '#00ff87',
    },
    {
      label: 'GitHub Repos & Stars',
      value: `${ghRepos} Repos • ${ghStars} ★`,
      icon: Star,
      color: '#ffd23f',
      shadow: '#be185d',
    },
    {
      label: 'Privacy & Telemetry',
      value: '0 Trackers (100% Clean)',
      icon: ShieldCheck,
      color: '#ec4899',
      shadow: '#00ff87',
    },
  ]

  return (
    <section
      id="community-roadmap"
      className="relative py-20 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden border-t-2 border-dashed border-white/15"
    >
      {/* 1. TRACTION & COMMUNITY METRICS */}
      <div className="text-center mb-10 relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-[#040a18] px-4 py-1.5 text-xs font-mono font-black uppercase tracking-widest text-[#00d2ff] shadow-[3px_3px_0_#be185d] -rotate-1 mb-4">
          <DoodleIcon kind="sparkle" size={14} />
          <span>TRACTION, COMMUNITY &amp; PUBLIC ROADMAP</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
          Built in Public.{' '}
          <span className="text-[#00ff87]">Backed by Real Users.</span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-neutral-300 font-medium">
          Zero ad-trackers, verified SHA-256 binaries, and transparent engineering milestones — connect with the INIXA community or follow what we&apos;re shipping next.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10 relative z-10">
        {metrics.map((m) => {
          const Icon = m.icon
          return (
            <div
              key={m.label}
              className="doodle-card rounded-[24px] p-5 flex items-center gap-4"
              style={{ boxShadow: `5px 5px 0 ${m.shadow}` }}
            >
              <div
                className="w-11 h-11 rounded-2xl bg-[#060e24] border-2 border-white flex items-center justify-center shrink-0"
                style={{ boxShadow: `2.5px 2.5px 0 ${m.color}` }}
              >
                <Icon className="w-5 h-5" style={{ color: m.color }} />
              </div>
              <div>
                <div className="font-mono text-base sm:text-lg font-black text-white leading-tight">
                  {m.value}
                </div>
                <div className="text-xs text-neutral-400 font-semibold mt-0.5">{m.label}</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Community Links Row */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-16 relative z-10">
        <a
          href="https://github.com/inixa-official"
          target="_blank"
          rel="noopener noreferrer"
          className="doodle-btn doodle-btn-outline px-4 py-2 text-xs font-black text-white hover:text-[#00ff87]"
        >
          <Code2 className="w-4 h-4 text-[#00d2ff]" />
          <span>GitHub (@inixa-official)</span>
        </a>
        <a
          href="https://www.linkedin.com/in/inixa-org-436107456"
          target="_blank"
          rel="noopener noreferrer"
          className="doodle-btn doodle-btn-outline px-4 py-2 text-xs font-black text-white hover:text-[#00ff87]"
        >
          <ExternalLink className="w-4 h-4 text-[#00ff87]" />
          <span>LinkedIn</span>
        </a>
        <a
          href="https://www.instagram.com/inixa.official/"
          target="_blank"
          rel="noopener noreferrer"
          className="doodle-btn doodle-btn-outline px-4 py-2 text-xs font-black text-white hover:text-[#ec4899]"
        >
          <ExternalLink className="w-4 h-4 text-[#ec4899]" />
          <span>Instagram (@inixa.official)</span>
        </a>
        <button
          type="button"
          onClick={() => navigate('/contact')}
          className="doodle-btn doodle-btn-outline px-4 py-2 text-xs font-black text-white hover:text-[#ffd23f]"
        >
          <MessageSquare className="w-4 h-4 text-[#ffd23f]" />
          <span>Feedback &amp; Bug Reports</span>
        </button>
      </div>

      {/* 2. PUBLIC ROADMAP / CHANGELOG */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14 relative z-10">
        {ROADMAP_ITEMS.map((col) => {
          const Icon = col.icon
          return (
            <div
              key={col.phase}
              className="doodle-card rounded-[26px] p-6"
              style={{ boxShadow: `6px 6px 0 ${col.shadow}` }}
            >
              <div className="flex items-center gap-2.5 mb-4">
                <Icon className="w-5 h-5" style={{ color: col.accent }} />
                <span
                  className="font-mono text-xs font-black tracking-wider uppercase"
                  style={{ color: col.accent }}
                >
                  {col.phase}
                </span>
              </div>
              <ul className="space-y-3">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200 font-semibold leading-snug">
                    <span
                      className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                      style={{ backgroundColor: col.accent }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      {/* 3. CAREERS / JOIN THE LAB */}
      <div
        id="careers"
        className="relative z-10 doodle-card rounded-[28px] p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6"
      >
        <div className="absolute -top-9 left-8 hidden sm:block pointer-events-auto">
          <DoodleCat pose="peeking" size={54} speech="Join our dev crew! 🐾" speechAlign="right" />
        </div>

        <div className="space-y-3 text-center lg:text-left max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-black uppercase text-[#00ff87]">
            <Briefcase className="w-4 h-4" />
            <span>CAREERS &amp; COLLABORATORS • JOIN INIXA</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-black text-white">
            Want to build Creative Ideas &amp; Clean Technology with us?
          </h3>
          <p className="text-xs sm:text-sm text-neutral-300 font-medium leading-relaxed">
            We&apos;re welcoming passionate builders, students, indie developers, and UI/UX designers to collaborate on free flagship products and paid client builds.
          </p>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
            {OPEN_ROLES.map((role) => (
              <span
                key={role}
                className="px-3 py-1 rounded-full bg-[#060e24] border border-white/25 text-[11px] font-mono font-bold text-neutral-200"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <a
            href="mailto:inixa.official@gmail.com?subject=Join%20INIXA%20-%20Developer%20/%20Collaborator%20Application"
            className="doodle-btn doodle-btn-green px-6 py-3 text-xs sm:text-sm font-black text-[#020612]"
          >
            <Mail className="w-4 h-4" />
            <span>Apply / Join Us</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="https://github.com/inixa-official"
            target="_blank"
            rel="noopener noreferrer"
            className="doodle-btn doodle-btn-outline px-5 py-3 text-xs sm:text-sm font-black text-white hover:text-[#00ff87]"
          >
            <Code2 className="w-4 h-4 text-[#00d2ff]" />
            <span>Contribute on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  )
}
