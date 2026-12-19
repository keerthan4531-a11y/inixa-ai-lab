import React, { useState, useEffect } from 'react'
import { DoodleHeroBackground } from '../components/doodle/DoodleHeroBackground'
import { HangingIdCard, EngineerProfile } from '../components/doodle/HangingIdCard'
import { InixaFooter } from '../components/footer/InixaFooter'
import { DoodleIcon, ART, CrewKind } from '../components/footer/DoodleCrewFooter'
import { DoodleCat } from '../components/doodle/DoodleCat'
import { DoodleBird, DoodlePenguin, DoodleSketchArrow } from '../components/doodle/DoodleCritters'
import { AboutLaunchVideoModal } from '../components/AboutLaunchVideoModal'
import { InixaBrandMark } from '../components/brand/InixaBrandMark'
import { useRoute, navigate } from '../router'
import {
  Sparkles,
  Shield,
  Layers,
  Cpu,
  Eye,
  Zap,
  Globe,
  Heart,
  Terminal,
  ArrowRight,
  Code2,
  CheckCircle2,
  ExternalLink,
  Users,
  ScrollText,
  BadgeCheck,
  Smartphone,
  HardDrive,
  Lock,
  Play,
} from 'lucide-react'

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
)

// Core Engineering Team Roster
const ENGINEERS: EngineerProfile[] = [
  {
    id: 'keerthan',
    name: 'Keerthan',
    handle: 'keerthan4531-a11y',
    githubUrl: 'https://github.com/keerthan4531-a11y',
    role: 'Founder & Chief Systems Architect',
    clearance: 'LEVEL 5 ARCHITECT',
    badgeId: 'INIXA-ARCH-001',
    avatar: '/team/keerthan.jpeg', // Verified photo provided by Keerthan
    bio: 'AI/ML Engineer & Full Stack Dev building systems that think. Leading EduSync and the INIXA mobile software ecosystem. Specializes in autonomous RAG pipelines, LangChain architectures, local neural models, and bit-perfect Android engineering.',
    responsibilities: [
      'Architected the INIXA AI multi-agent neural sandbox with local quantized LLM inference via Android Vulkan and NNAPI compute shaders.',
      'Engineered BeatBox Pro and BeatBox Ultra 32-bit floating-point ALSA audio pipelines with parametric equalizers and synchronized kinetic lyrics.',
      'Designed the Living Sketchbook Doodle UI, tactile physics engine, and physical device verification methodology.',
      'Enforces the 100% Zero-Surveillance architecture — strictly zero Google Play dependencies, zero telemetry SDKs, and published SHA-256 integrity signatures across all 15 APKs.',
    ],
    skills: [
      'AI/ML Systems',
      'Autonomous RAG',
      'LangChain',
      'Local LLMs',
      'Android Jetpack',
      'FastAPI',
      'Kotlin Coroutines',
      'Zero Telemetry',
      'Full Stack',
    ],
    reposCount: 23,
    accentColor: '#00ff87',
    shadowColor: '#be185d',
    mascotQuote: 'Lead Architect! Crafting software that thinks and breathes.',
  },
  {
    id: 'thanga-prabhu',
    name: 'Thanga Prabhu A',
    handle: 'hatakekakashi55',
    githubUrl: 'https://github.com/hatakekakashi55',
    role: 'Core Systems & Graphics Architect',
    clearance: 'LEVEL 4 SYSTEMS',
    badgeId: 'INIXA-ENG-002',
    avatar: 'https://avatars.githubusercontent.com/u/192487286?v=4',
    bio: 'Core Systems & Graphics Engineer specializing in low-latency rendering, Android graphics pipelines, and native execution efficiency.',
    responsibilities: [
      'Researches low-level shader compilers and 120Hz liquid glass refractive optics using Android Graphics Shading Language (AGSL).',
      'Optimizes media streaming buffers and cross-platform native execution cores for Lumina Browser and Liquid Stream.',
      'Maintains reproducible compilation toolchains for direct-to-device APK builds with zero cloud telemetry hooks.',
    ],
    skills: [
      'Android Native',
      'Graphics Shaders',
      'AGSL & Skia',
      'Systems Architecture',
      'C++ / NDK',
      'Java/Kotlin',
      'Hardware Acceleration',
    ],
    reposCount: 15,
    accentColor: '#00d2ff',
    shadowColor: '#ffd23f',
    mascotQuote: 'Zero bloatware. High-octane native performance!',
  },
  {
    id: 'pandeeswaran',
    name: 'Pandeeswaran Pichaipandi',
    handle: 'pandeeswaran-08',
    githubUrl: 'https://github.com/pandeeswaran-08',
    role: 'AI & Data Science Engineer | MERN & Python Dev',
    clearance: 'LEVEL 4 NEURAL',
    badgeId: 'INIXA-ENG-003',
    avatar: 'https://avatars.githubusercontent.com/u/231992542?v=4',
    bio: 'AI & Data Science Learner, Python & MERN Stack Developer building frontier LLM and RAG applications. B.Tech AI & DS (3rd Year) @ NSCET.',
    responsibilities: [
      'Develops high-throughput retrieval pipelines, vector embeddings, and LangChain autonomous agents for knowledge containment.',
      'Engineers FastAPI backend services and MERN-stack administrative interfaces for laboratory dispatch.',
      'Benchmarks model quantization, inference latencies, and knowledge grounding for Infopedia Alpha and INIXA AI.',
    ],
    skills: [
      'AI & Data Science',
      'RAG & LLMs',
      'LangChain',
      'FastAPI',
      'Python',
      'MERN Stack',
      'Vector DBs',
      'REST APIs',
    ],
    reposCount: 30,
    accentColor: '#ffd23f',
    shadowColor: '#be185d',
    mascotQuote: 'Grounding neural agents with verified real-time data!',
  },
  {
    id: 'poobathi',
    name: 'POOBATHI RAJAN M',
    handle: 'poobathi867',
    githubUrl: 'https://github.com/poobathi867',
    role: 'Software Systems Engineer',
    clearance: 'LEVEL 3 CORE',
    badgeId: 'INIXA-ENG-004',
    avatar: 'https://avatars.githubusercontent.com/u/228177018?v=4',
    bio: 'Software Systems Engineer focused on disciplined goal-driven software craft, system stability, and dependable mobile workflows.',
    responsibilities: [
      'Implements robust state management and offline cache synchronization for Clipster and MyTube.',
      'Executes rigorous hardware compatibility verification across Snapdragon, Dimensity, and Tensor silicon.',
      'Maintains data integrity checks, memory release monitors, and clean component lifecycle guarantees.',
    ],
    skills: [
      'Software Systems',
      'Full Stack Dev',
      'Android Diagnostics',
      'Quality Assurance',
      'Git Workflows',
      'Offline Caching',
    ],
    reposCount: 7,
    accentColor: '#ec4899',
    shadowColor: '#00ff87',
    mascotQuote: 'Laser focus on goals and rock-solid system stability!',
  },
  {
    id: 'gobipandi',
    name: 'GOBI PANDI',
    handle: 'gobipandi2006-afk',
    githubUrl: 'https://github.com/gobipandi2006-afk',
    role: 'Full Stack & Mobile Systems Engineer',
    clearance: 'LEVEL 3 CORE',
    badgeId: 'INIXA-ENG-005',
    avatar: 'https://github.com/gobipandi2006-afk.png',
    bio: 'Full Stack & Mobile developer crafting fast, affordable client websites, responsive UIs, and Android application integrations at INIXA.',
    responsibilities: [
      'Builds high-speed, low-cost custom client websites and web portals for startups and businesses.',
      'Collaborates on Android feature modules, API integrations, and production deployments.',
    ],
    skills: ['Full Stack Web', 'React / TypeScript', 'Android Dev', 'REST APIs', 'UI Engineering'],
    reposCount: 10,
    accentColor: '#00d2ff',
    shadowColor: '#be185d',
    mascotQuote: 'Shipping clean websites & apps at unbeatable speed!',
  },
  {
    id: 'gowthamann',
    name: 'GOWTHAMAN N',
    handle: 'gowthamann45',
    githubUrl: 'https://github.com/gowthamann45',
    role: 'Backend & Application Developer',
    clearance: 'LEVEL 3 CORE',
    badgeId: 'INIXA-ENG-006',
    avatar: 'https://github.com/gowthamann45.png',
    bio: 'Application & backend engineer focused on scalable service architectures, database pipelines, and reliable client product delivery.',
    responsibilities: [
      'Architects backend services, authentication flows, and deployment pipelines for INIXA client projects.',
      'Maintains build reliability and cross-device testing across INIXA flagship releases.',
    ],
    skills: ['Backend Systems', 'Node.js / Python', 'Databases', 'Android Build', 'Cloud Deploy'],
    reposCount: 9,
    accentColor: '#ffd23f',
    shadowColor: '#00ff87',
    mascotQuote: 'Clean technology that scales for every client!',
  },
  {
    id: 'riopraveen',
    name: 'PRAVEEN (RIO)',
    handle: 'Riopraveen',
    githubUrl: 'https://github.com/Riopraveen',
    role: 'Frontend & Creative UI Engineer',
    clearance: 'LEVEL 3 CORE',
    badgeId: 'INIXA-ENG-007',
    avatar: 'https://github.com/Riopraveen.png',
    bio: 'Creative UI & frontend engineer turning ideas into polished, interactive web experiences and mobile interfaces.',
    responsibilities: [
      'Designs and implements responsive, modern user interfaces for client websites and INIXA web portals.',
      'Optimizes frontend performance, animations, and mobile-first layouts.',
    ],
    skills: ['Frontend UI', 'React', 'Tailwind CSS', 'Motion Design', 'Product Craft'],
    reposCount: 8,
    accentColor: '#00ff87',
    shadowColor: '#be185d',
    mascotQuote: 'Creative ideas meets clean technology!',
  },
]

// The 4 Core Engineering Pillars
const PILLARS = [
  {
    icon: <Eye className="w-6 h-6 text-[#00d2ff]" />,
    title: 'Liquid Glass Optics & 120Hz Physics',
    tag: 'AGSL & SKIA',
    description:
      'We treat user interfaces as optical physics. Light refracts through chromatic layers, specular edges highlight active surfaces, and motion follows physical spring tension with 120Hz frame pacing.',
  },
  {
    icon: <Shield className="w-6 h-6 text-[#00ff87]" />,
    title: 'Zero Surveillance Architecture',
    tag: 'AIR-GAPPED',
    description:
      'No third-party SDK trackers, no telemetry hooks, no advertising beacons. Your audio files, bookmarks, search queries, and local LLM prompts stay strictly local on device hardware.',
  },
  {
    icon: <Cpu className="w-6 h-6 text-[#ffd23f]" />,
    title: 'Bit-Perfect Native Acceleration',
    tag: 'ALSA & VULKAN',
    description:
      'Custom ExoPlayer 32-bit floating-point pipelines, Vulkan compute shaders for local AI, GPU displacement, and direct memory streaming engineered for peak mobile efficiency without thermal throttling.',
  },
  {
    icon: <Terminal className="w-6 h-6 text-[#ec4899]" />,
    title: 'Direct Cryptographic Releases',
    tag: 'SHA-256 VAULT',
    description:
      'We release software with rapid iteration. Unfettered by app store bureaucratic delays and censorship, each binary is digitally signed and distributed directly to power users with published SHA-256 sums.',
  },
]

export const AboutPage: React.FC = () => {
  const currentPath = useRoute()
  const isEngineersRoute =
    currentPath === '/engineers' ||
    currentPath === '/team' ||
    currentPath === '/about/engineers'

  const [activeTab, setActiveTab] = useState<'manifesto' | 'engineers'>(
    isEngineersRoute ? 'engineers' : 'manifesto'
  )
  // 40s Launch Video auto-plays on About page entry as requested, with a clear Skip button
  const [showFilm, setShowFilm] = useState(true)

  useEffect(() => {
    if (isEngineersRoute) {
      setActiveTab('engineers')
    }
  }, [isEngineersRoute])

  return (
    <div className="relative min-h-screen pt-28 pb-24 bg-[#020612] text-white selection:bg-[#be185d] selection:text-white overflow-hidden font-sans">
      {/* 40-Second Launch Film Overlay Modal (Auto-plays on entry, with Skip button) */}
      <AboutLaunchVideoModal isOpen={showFilm} onClose={() => setShowFilm(false)} />

      {/* Living Sketchbook Doodle Canvas Background (Graph paper, rockets, paper airplanes, stars) */}
      <DoodleHeroBackground />

      {/* Living Sketchbook Doodle Styles */}
      <style>{`
        .doodle-card {
          position: relative;
          background: #040a18;
          border: 2.5px solid #ffffff;
          box-shadow: 6px 6px 0 #be185d;
          transition: transform 0.2s cubic-bezier(0.3, 1.4, 0.5, 1), box-shadow 0.2s cubic-bezier(0.3, 1.4, 0.5, 1);
        }
        .doodle-card:hover {
          transform: translateY(-3px) rotate(-0.3deg);
          box-shadow: 8px 8px 0 #00ff87;
        }
        .doodle-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border-radius: 999px;
          font-weight: 850;
          letter-spacing: -0.01em;
          transition: transform 0.18s cubic-bezier(0.3, 1.4, 0.5, 1), box-shadow 0.18s cubic-bezier(0.3, 1.4, 0.5, 1);
          cursor: pointer;
        }
        .doodle-btn-green {
          background: linear-gradient(135deg, #00ff87, #10b981);
          color: #020612;
          border: 2px solid #ffffff;
          box-shadow: 4px 4px 0 #be185d;
        }
        .doodle-btn-green:hover {
          transform: translateY(-2px) rotate(-1.5deg);
          box-shadow: 6px 6px 0 #ffd23f;
        }
        .doodle-btn-green:active {
          transform: translateY(2px);
          box-shadow: 1px 1px 0 #be185d;
        }
        .doodle-btn-outline {
          background: #040a18;
          color: #ffffff;
          border: 2px solid #ffffff;
          box-shadow: 3px 3px 0 #00ff87;
        }
        .doodle-btn-outline:hover {
          transform: translateY(-2px) rotate(1.2deg);
          border-color: #00ff87;
          box-shadow: 5px 5px 0 #be185d;
        }
        .doodle-stamp {
          border: 2px dashed #00ff87;
          transform: rotate(-2deg);
          font-weight: 900;
          text-transform: uppercase;
        }
      `}</style>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* HEADER SECTION with Critters */}
        <div className="text-center max-w-4xl mx-auto mb-10 pt-2 relative">
          <div className="flex items-center justify-center gap-6 -mb-2 relative z-20 pointer-events-auto">
            <DoodleBird pose="singing" size={48} speech="Meet the minds behind INIXA! ♪" speechAlign="top" />
            <DoodleCat pose="sitting" size={56} speech="All code audited & signed! 🐾" speechAlign="top" />
            <DoodlePenguin pose="waddling" size={50} speech="7 Engineers • 17+ APKs 🐧" speechAlign="top" />
          </div>

          {/* Stamped Tagline Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border-2 border-white bg-[#040a18] shadow-[3px_3px_0_#be185d] -rotate-1 mb-5">
            <DoodleIcon kind="bolt" size={14} />
            <span className="text-xs font-mono font-black tracking-widest uppercase text-[#00ff87]">
              INIXA • CREATIVE IDEAS MEETS CLEAN TECHNOLOGY
            </span>
            <DoodleIcon kind="sparkle" size={14} />
          </div>

          <h1 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] mb-4">
            Engineering Software as <br />
            <span className="text-[#00ff87] relative inline-block">
              Physical Tactile Instruments
              {/* Hand-drawn squiggly underline */}
              <svg
                className="absolute -bottom-2.5 sm:-bottom-3 left-0 w-full h-3 sm:h-4"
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
          </h1>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl mx-auto font-medium mt-4 sm:mt-6 px-2 mb-6">
            INIXA is a Product &amp; Service tech startup built on one conviction: Creative Ideas meets Clean Technology. We release our own AI &amp; Android apps for free with zero telemetry, and build custom websites and mobile apps for clients at the lowest cost in the market.
          </p>

          {/* Watch 40s Launch Film Doodle Trigger Button */}
          <div className="flex justify-center mb-2">
            <button
              type="button"
              onClick={() => setShowFilm(true)}
              className="doodle-btn doodle-btn-green px-5 py-2.5 text-xs sm:text-sm font-black shadow-[4px_4px_0_#be185d]"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Watch 40s Launch Film</span>
            </button>
          </div>
        </div>

        {/* TACTILE DOODLE TAB SWITCHER: Manifesto vs Core Engineers (Responsive Mobile & Desktop) */}
        <div className="flex items-center justify-center gap-2 mb-10 sm:mb-14 px-2">
          <div className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center p-1 sm:p-1.5 rounded-2xl sm:rounded-full border-2 border-white bg-[#040a18] shadow-[4px_4px_0_#00ff87] max-w-full">
            <button
              type="button"
              onClick={() => {
                setActiveTab('manifesto')
                navigate('/about')
              }}
              className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
                activeTab === 'manifesto'
                  ? 'bg-[#00ff87] text-[#020612] shadow-[2px_2px_0_#be185d] -rotate-1'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <ScrollText className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
              <span>The Manifesto</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('engineers')
                navigate('/engineers')
              }}
              className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
                activeTab === 'engineers'
                  ? 'bg-[#00ff87] text-[#020612] shadow-[2px_2px_0_#be185d] -rotate-1'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <Users className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
              <span>Core Engineers ({ENGINEERS.length})</span>
              <span className="w-2 h-2 rounded-full bg-[#be185d] animate-pulse" />
            </button>
          </div>
        </div>

        {/* ============================================================= */}
        {/* VIEW 1: CORE ENGINEERS ROSTER WITH HANGING DOODLE ID CARDS   */}
        {/* ============================================================= */}
        {activeTab === 'engineers' && (
          <div className="space-y-16 animate-in fade-in duration-300">
            {/* Section Eyebrow Banner */}
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="doodle-stamp px-4 py-1 rounded-full text-xs bg-[#be185d] text-white shadow-[2px_2px_0_#00ff87]">
                OFFICIAL LABORATORY PERSONNEL
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mt-3">
                The Architects Behind the Metal
              </h2>
              <p className="text-sm text-neutral-300 mt-2 font-medium">
                Every line of Kotlin, AGSL shader, Python agent, and audio pipeline is handcrafted by our core engineering team. Hover each hanging ID card to inspect credentials.
              </p>
            </div>

            {/* Engineer Profile Cards: Hanging Lanyard ID Card on Left, Detailed Dossier on Right */}
            <div className="space-y-14">
              {ENGINEERS.map((eng, idx) => (
                <div
                  key={eng.id}
                  className="doodle-card rounded-[32px] p-6 sm:p-10 border-2 border-white relative overflow-hidden"
                  style={{
                    boxShadow: `7px 7px 0 ${eng.shadowColor}`,
                  }}
                >
                  {/* Subtle Corner Ambient Aura */}
                  <div
                    className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-25"
                    style={{ backgroundColor: eng.accentColor }}
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                    {/* Column 1: Hanging Doodle Lanyard ID Card Badge */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-start">
                      <HangingIdCard engineer={eng} />
                    </div>

                    {/* Column 2: Detailed Architectural Dossier */}
                    <div className="lg:col-span-7 space-y-5">
                      {/* Top Badges: Role and Clearance */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="doodle-stamp px-3 py-1 rounded-full text-xs font-black"
                          style={{
                            backgroundColor: eng.accentColor,
                            color: '#020612',
                            boxShadow: `2px 2px 0 ${eng.shadowColor}`,
                          }}
                        >
                          {eng.role}
                        </span>

                        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#060e24] border border-white/40 text-neutral-300">
                          {eng.badgeId}
                        </span>

                        <a
                          href={eng.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#060e24] border border-white text-white hover:text-[#00ff87] hover:border-[#00ff87] transition-all shadow-[2px_2px_0_#be185d]"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>{eng.reposCount} Repositories</span>
                          <ExternalLink className="w-3 h-3 text-[#00ff87]" />
                        </a>
                      </div>

                      {/* Name and Handle Header */}
                      <div>
                        <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                          {eng.name}
                        </h3>
                        <p className="text-sm font-mono text-[#00ff87] font-bold mt-1">
                          @{eng.handle}
                        </p>
                      </div>

                      {/* Bio Statement */}
                      <p className="text-sm sm:text-base text-neutral-200 leading-relaxed font-medium bg-[#020612] p-4 rounded-2xl border border-white/20 shadow-inner">
                        {eng.bio}
                      </p>

                      {/* Engineering Contributions & Systems Built */}
                      <div className="space-y-2 pt-2 border-t-2 border-dashed border-white/20">
                        <h4 className="text-xs font-mono font-black uppercase tracking-wider text-[#00ff87] flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5" />
                          <span>Key Systems Engineered at INIXA Labs:</span>
                        </h4>
                        <div className="space-y-2">
                          {eng.responsibilities.map((resp, rIdx) => (
                            <div key={rIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300 font-medium">
                              <span className="text-[#00ff87] font-black shrink-0 mt-0.5">✔</span>
                              <span className="leading-relaxed">{resp}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Core Technical Stack Skills */}
                      <div className="pt-2 border-t-2 border-dashed border-white/20">
                        <h4 className="text-xs font-mono font-black uppercase tracking-wider text-neutral-400 mb-2.5">
                          Specialized Tooling &amp; Paradigms:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {eng.skills.map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className="px-3 py-1 rounded-xl text-xs font-mono font-bold bg-[#060e24] border border-white/30 text-white shadow-[2px_2px_0_rgba(255,255,255,0.15)] hover:border-white transition-colors"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Direct GitHub Profile Action */}
                      <div className="pt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={eng.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="doodle-btn doodle-btn-green px-6 py-2.5 text-xs font-black text-[#020612]"
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>View {eng.name}&apos;s GitHub</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        <button
                          type="button"
                          onClick={() => navigate('/products')}
                          className="doodle-btn doodle-btn-outline px-5 py-2.5 text-xs font-black text-white hover:text-[#00ff87]"
                        >
                          <span>Explore Built Products</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================= */}
        {/* VIEW 2: THE MANIFESTO, LAB CREED & HARDWARE PHILOSOPHY       */}
        {/* ============================================================= */}
        {activeTab === 'manifesto' && (
          <div className="space-y-16 animate-in fade-in duration-300">
            {/* Manifesto Deep Narrative */}
            <div className="doodle-card rounded-[32px] p-8 sm:p-12 border-2 border-white shadow-[7px_7px_0_#00ff87]">
              {/* Peeking Mascot atop card */}
              <div className="absolute -top-10 right-10 z-20 hidden sm:block">
                <DoodleBird pose="flying" size={60} speech="Living Sketchbook manifesto! 📜" speechAlign="left" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-white bg-[#060e24] px-3.5 py-1 text-xs font-mono font-bold text-[#00ff87] shadow-[2px_2px_0_#be185d]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>DECLARATION OF INDEPENDENT SOFTWARE</span>
                </div>
                <InixaBrandMark variant="seal" size={44} showWordmark />
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight mb-6">
                Creative Ideas meets Clean Technology
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-neutral-200 leading-relaxed font-medium">
                <p>
                  <strong className="text-white">INIXA</strong> is a Product &amp; Service technology startup built by a 7-engineer crew on a clear conviction: modern software has become bloated, overpriced, and surveillance-driven. We build software that feels tactile, respects privacy, and runs at native speed.
                </p>
                <p>
                  On the <strong className="text-[#00ff87]">Product side</strong>, we engineer and release <strong className="text-white">11+ flagship Android apps and AI tools 100% free</strong> — including audiophile players (BeatBox Ultra, Pro &amp; Lite), next-gen YouTube &amp; AI Karaoke clients (MyTube 2.0 &amp; MyTube), an autonomous Doodle AI agent with MCP tools (PawPal), a hardened privacy browser (Lumina), and an air-gapped AI sandbox (INIXA AI).
                </p>
                <p>
                  On the <strong className="text-[#ec4899]">Service side</strong>, we partner directly with startups, founders, and businesses to build <strong className="text-white">custom websites, web portals, native Android apps, and AI agents at the lowest cost in the market</strong> — with zero agency middlemen, full source ownership, and 24-hour engineer communication.
                </p>
                <p>
                  Every public release is compiled as an independent, signed binary with published SHA-256 checksums, zero Google/Meta ad SDKs, and zero telemetry beacons.
                </p>
              </div>
            </div>

            {/* Dual Business Model: Free Products + Lowest-Cost Client Builds */}
            <div>
              <div className="text-center mb-10">
                <span className="doodle-stamp px-3 py-1 rounded-full text-xs bg-[#00ff87] text-[#020612] shadow-[2px_2px_0_#be185d]">
                  PRODUCT + SERVICE STARTUP MODEL
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-white mt-3">
                  What We Do at INIXA
                </h2>
                <p className="text-sm text-neutral-300 mt-2 font-medium max-w-2xl mx-auto">
                  Free open software for everyone. Unbeatable, lowest-market-rate custom engineering for clients.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="doodle-card rounded-[28px] p-7 border-2 border-white shadow-[6px_6px_0_#00ff87] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="doodle-stamp text-[10px]">TRACK 01 • FREE FOREVER</span>
                    <span className="font-mono text-xs font-black text-[#00ff87]">11+ APPS</span>
                  </div>
                  <h3 className="text-2xl font-black text-white">Free Flagship Apps &amp; AI Tools</h3>
                  <p className="text-sm text-neutral-300 font-medium leading-relaxed">
                    Every app in the INIXA catalog — BeatBox Ultra/Pro/Lite, MyTube 2.0, PawPal, INIXA AI, Lumina Browser, Liquid Stream, Clipster, and Infopedia — is free to download with zero ads and zero trackers.
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-mono text-neutral-200">
                    <div className="p-2.5 rounded-xl bg-[#060e24] border border-white/20">• 32-bit Audiophile DSP</div>
                    <div className="p-2.5 rounded-xl bg-[#060e24] border border-white/20">• On-Device AI Karaoke</div>
                    <div className="p-2.5 rounded-xl bg-[#060e24] border border-white/20">• MCP Agent Runtime</div>
                    <div className="p-2.5 rounded-xl bg-[#060e24] border border-white/20">• SHA-256 Verified APKs</div>
                  </div>
                </div>

                <div className="doodle-card rounded-[28px] p-7 border-2 border-white shadow-[6px_6px_0_#be185d] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="doodle-stamp text-[10px] !border-[#ec4899] !text-[#ec4899]">TRACK 02 • LOWEST RATE</span>
                    <span className="font-mono text-xs font-black text-[#ec4899]">CLIENT STUDIO</span>
                  </div>
                  <h3 className="text-2xl font-black text-white">Custom Websites, Apps &amp; AI Builds</h3>
                  <p className="text-sm text-neutral-300 font-medium leading-relaxed">
                    Need a modern website, Android app, or custom AI chatbot for your business? Our 7-engineer crew builds and ships production software faster and at a lower rate than anyone else in the market.
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-mono text-neutral-200">
                    <div className="p-2.5 rounded-xl bg-[#060e24] border border-white/20">• React &amp; Next.js Web</div>
                    <div className="p-2.5 rounded-xl bg-[#060e24] border border-white/20">• Kotlin Android Apps</div>
                    <div className="p-2.5 rounded-xl bg-[#060e24] border border-white/20">• RAG &amp; MCP AI Bots</div>
                    <div className="p-2.5 rounded-xl bg-[#060e24] border border-white/20">• Full Source Ownership</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Technology Stack Matrix */}
            <div className="doodle-card rounded-[32px] p-7 sm:p-10 border-2 border-white shadow-[6px_6px_0_#00d2ff]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <div className="text-xs font-mono font-black uppercase text-[#00d2ff] mb-1">
                    OUR ENGINEERING STACK
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    Clean Technology Under the Hood
                  </h3>
                </div>
                <span className="doodle-stamp text-[10px]">PRODUCTION PROVEN</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs font-mono font-bold">
                {[
                  { name: 'Kotlin 2.1', sub: 'Native Android' },
                  { name: 'Jetpack Compose', sub: '120Hz Doodle UI' },
                  { name: 'React & Vite', sub: 'Web & Portals' },
                  { name: 'Three.js / WebGL', sub: 'Liquid Glass 3D' },
                  { name: 'Media3 / ExoPlayer', sub: 'Bit-Perfect Audio' },
                  { name: 'MCP & Local LLMs', sub: 'Agentic AI' },
                ].map((tech) => (
                  <div
                    key={tech.name}
                    className="p-3.5 rounded-2xl bg-[#060e24] border border-white/25 text-center"
                  >
                    <div className="text-white font-black">{tech.name}</div>
                    <div className="text-[10px] text-[#00ff87] mt-1">{tech.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Complete 11-App Free Ecosystem Directory */}
            <div>
              <div className="text-center mb-10">
                <span className="doodle-stamp px-3 py-1 rounded-full text-xs bg-[#00d2ff] text-[#020612] shadow-[2px_2px_0_#be185d]">
                  COMPLETE FREE ECOSYSTEM • 11 APPS
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-white mt-3">
                  Every Flagship We Built &amp; Shipped
                </h2>
                <p className="text-sm text-neutral-300 mt-2 font-medium max-w-2xl mx-auto">
                  Every product below is engineered in-house by our crew and released completely free with zero trackers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { id: 'beatbox-ultra', name: 'BeatBox Ultra', tag: 'AUDIO • HAZE GLASS', desc: 'Flagship Liquid Glass audiophile player with 120Hz shaders and lossless FLAC.' },
                  { id: 'beatbox-pro', name: 'BeatBox Pro', tag: 'AUDIO • 32-BIT DSP', desc: 'Direct ALSA / USB DAC workstation with 31-band parametric EQ & lyric sync.' },
                  { id: 'beatbox-lite', name: 'BeatBox Lite', tag: 'AUDIO • 10.9 MB', desc: 'Featherweight sub-15MB Kotlin audio & cinema player for instant offline playback.' },
                  { id: 'mytube-2', name: 'MyTube 2.0 (MeeTube)', tag: 'VIDEO + AI KARAOKE', desc: 'Ad-free 4K Media3 YouTube + MeeTune music mode, AI vocal removal & MIT KEMAR spatial.' },
                  { id: 'mytube', name: 'MyTube', tag: 'VIDEO • PIPED', desc: 'Privacy-first decentralized YouTube client with SponsorBlock & background PIP.' },
                  { id: 'pawpal', name: 'PawPal', tag: 'DOODLE AI AGENT', desc: 'Mochi & Biscuit Compose UI with Plan-and-Execute ReAct agent, MCP tools & proxy pool.' },
                  { id: 'inixa-ai', name: 'INIXA AI', tag: 'LOCAL NEURAL', desc: 'Air-gapped multi-agent LLM sandbox with grounded RAG and hardware containment.' },
                  { id: 'lumina', name: 'Lumina Browser', tag: 'PRIVACY • TOR', desc: 'Hardened mobile browser with one-tap RAM session wipe and zero telemetry.' },
                  { id: 'liquid-stream', name: 'Liquid Stream', tag: '4K BROADCAST', desc: 'Edge HLS ultra-low latency cinema & live streaming hub with gesture dials.' },
                  { id: 'clipster', name: 'Clipster', tag: 'STUDIO UTILITY', desc: 'Multi-thread media fetcher, ringtone slicer, and lossless sample transcoder.' },
                  { id: 'wikipedia-app', name: 'Infopedia Alpha', tag: 'OFFLINE KNOWLEDGE', desc: 'ZIM-compressed offline encyclopedia with grounded local AI research citations.' },
                ].map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => navigate(`/product/${app.id}`)}
                    className="doodle-card rounded-[22px] p-5 text-left border-2 border-white shadow-[4px_4px_0_#be185d] hover:shadow-[6px_6px_0_#00ff87] transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-black text-white text-base">{app.name}</span>
                      <span className="text-[10px] font-mono font-black text-[#00ff87] px-2 py-0.5 rounded-full bg-[#060e24] border border-white/30">
                        {app.tag}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-300 font-medium leading-relaxed">
                      {app.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Why Clients Choose INIXA + 4-Step Delivery Process */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 doodle-card rounded-[28px] p-7 sm:p-8 border-2 border-white shadow-[6px_6px_0_#00ff87] space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-black uppercase text-[#00ff87]">
                  <span>WHY INIXA IS LOWEST COST IN THE MARKET</span>
                </div>
                <h3 className="text-2xl font-black text-white">
                  Zero Middlemen. Direct Engineer Pricing.
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 font-medium leading-relaxed">
                  Traditional software agencies charge 3x–5x markups for sales teams, project managers, and office overhead. At INIXA, you work directly with the 7 engineers writing your code.
                </p>
                <div className="space-y-2.5 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-[#060e24] border border-white/20 flex items-center justify-between">
                    <span className="text-neutral-300">Agency Markups &amp; Retainers</span>
                    <span className="text-[#00ff87] font-black">0% (Eliminated)</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#060e24] border border-white/20 flex items-center justify-between">
                    <span className="text-neutral-300">Source Code &amp; Repo Ownership</span>
                    <span className="text-[#00ff87] font-black">100% Client Owned</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#060e24] border border-white/20 flex items-center justify-between">
                    <span className="text-neutral-300">Quote Turnaround</span>
                    <span className="text-[#ffd23f] font-black">Within 24 Hours</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 doodle-card rounded-[28px] p-7 sm:p-8 border-2 border-white shadow-[6px_6px_0_#be185d] space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-black uppercase text-[#ec4899]">
                  <span>4-STEP CLIENT BUILD PIPELINE</span>
                </div>
                <h3 className="text-2xl font-black text-white">
                  From Idea to Live Launch
                </h3>
                <div className="space-y-3 text-xs sm:text-sm">
                  {[
                    { step: '01', title: 'Idea & Free Quote', desc: 'Share your website, Android app, or AI requirement via inixa.official@gmail.com or /contact.' },
                    { step: '02', title: 'Rapid UI Prototype', desc: 'We craft a fast, modern layout (Liquid Glass, Doodle, or Clean SaaS) tailored to your brand.' },
                    { step: '03', title: 'Full-Stack / Native Build', desc: 'Clean Kotlin, React, Node.js, or AI/MCP engineering tested on real devices.' },
                    { step: '04', title: 'Deploy & Handover', desc: 'Live deployment on Vercel/Play Store with complete GitHub source code handover.' },
                  ].map((s) => (
                    <div key={s.step} className="flex items-start gap-3 p-3 rounded-xl bg-[#060e24] border border-white/15">
                      <span className="font-mono font-black text-[#00ff87] shrink-0">{s.step}</span>
                      <div>
                        <div className="font-black text-white">{s.title}</div>
                        <div className="text-xs text-neutral-300 font-medium mt-0.5">{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Startup Journey & Milestones */}
            <div className="doodle-card rounded-[32px] p-7 sm:p-10 border-2 border-white shadow-[6px_6px_0_#ffd23f]">
              <div className="text-center mb-8">
                <span className="doodle-stamp px-3 py-1 rounded-full text-xs bg-[#ffd23f] text-[#020612]">
                  STARTUP TIMELINE • 2025 – 2027
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white mt-3">
                  The INIXA Evolution
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 rounded-2xl bg-[#060e24] border-2 border-white/25 space-y-2">
                  <div className="font-mono text-xs font-black text-[#00ff87]">PHASE 1 • 2025</div>
                  <div className="font-black text-white text-lg">Audio &amp; Native Roots</div>
                  <p className="text-xs text-neutral-300 font-medium leading-relaxed">
                    Started building bit-perfect Android music workstations (BeatBox Lite, Pro &amp; Ultra) and privacy utilities with zero telemetry.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#060e24] border-2 border-white/25 space-y-2">
                  <div className="font-mono text-xs font-black text-[#00d2ff]">PHASE 2 • 2026 (NOW)</div>
                  <div className="font-black text-white text-lg">11 Apps + Client Studio</div>
                  <p className="text-xs text-neutral-300 font-medium leading-relaxed">
                    Expanded to 7 core engineers, launched MyTube 2.0 &amp; PawPal AI Agent, and opened INIXA&apos;s lowest-cost client web &amp; app studio.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#060e24] border-2 border-white/25 space-y-2">
                  <div className="font-mono text-xs font-black text-[#ec4899]">PHASE 3 • 2027</div>
                  <div className="font-black text-white text-lg">Open Ecosystem &amp; Edge AI</div>
                  <p className="text-xs text-neutral-300 font-medium leading-relaxed">
                    Open-sourcing Liquid Glass UI kits, on-device GGUF inference, TV/Auto sync, and scaling global client software delivery.
                  </p>
                </div>
              </div>
            </div>

            {/* Core 4 Pillars Grid */}
            <div>
              <div className="text-center mb-10">
                <span className="doodle-stamp px-3 py-1 rounded-full text-xs bg-[#ffd23f] text-[#020612] shadow-[2px_2px_0_#be185d]">
                  UNCOMPROMISING FOUNDATIONS
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-white mt-3">
                  Our Engineering Creed
                </h2>
                <p className="text-sm text-neutral-300 mt-2 font-medium">
                  Four structural pillars that govern every line of code written in our laboratory.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {PILLARS.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="doodle-card rounded-[26px] p-7 border-2 border-white shadow-[5px_5px_0_#be185d] hover:shadow-[7px_7px_0_#00ff87] space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[#060e24] border-2 border-white flex items-center justify-center shadow-[3px_3px_0_#00ff87]">
                        {pillar.icon}
                      </div>
                      <span className="px-3 py-1 rounded-full text-[10px] font-mono font-black border border-white bg-[#060e24] text-neutral-300">
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-black text-white">{pillar.title}</h3>
                    <p className="text-sm text-neutral-300 font-medium leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* The Zero-Surveillance Anti-Telemetry Charter */}
            <div className="doodle-card rounded-[32px] p-8 sm:p-10 border-2 border-white shadow-[7px_7px_0_#ffd23f]">
              <div className="flex items-center gap-2 mb-3">
                <Lock className="w-5 h-5 text-[#00ff87]" />
                <h3 className="text-2xl font-black text-white">The Zero-Telemetry Charter</h3>
              </div>
              <p className="text-sm text-neutral-300 font-medium mb-6 leading-relaxed">
                We maintain an absolute zero-tolerance policy against digital tracking. Here is what you will NEVER find inside any INIXA APK release:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#020612] border-2 border-white shadow-[3px_3px_0_#be185d]">
                  <div className="text-xs font-mono font-black text-[#be185d] mb-1">0 TRACKER BEACONS</div>
                  <div className="text-xs text-neutral-300 font-medium">
                    Zero Google Analytics, Firebase, Facebook SDK, Adjust, or AppsFlyer telemetry hooks.
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#020612] border-2 border-white shadow-[3px_3px_0_#00ff87]">
                  <div className="text-xs font-mono font-black text-[#00ff87] mb-1">0 SURVEILLANCE ADS</div>
                  <div className="text-xs text-neutral-300 font-medium">
                    Zero AdMob or behavioral programmatic auction engines injecting bloat into your device.
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#020612] border-2 border-white shadow-[3px_3px_0_#ffd23f]">
                  <div className="text-xs font-mono font-black text-[#ffd23f] mb-1">100% AIR-GAPPED CODE</div>
                  <div className="text-xs text-neutral-300 font-medium">
                    Local audio decoding, local Wikipedia ZIM indexing, and local neural model inference.
                  </div>
                </div>
              </div>

              <p className="mt-5 p-4 rounded-2xl bg-[#060e24] border border-white/30 text-xs sm:text-sm text-neutral-300 font-medium leading-relaxed">
                <span className="font-black text-white">Website note:</span> The INIXA portal uses
                cookieless, aggregate Vercel Web Analytics to count page views. Product likes are
                stored under a hashed browser ID, and feedback is saved only when you choose to
                send it. None of this exists inside the APKs themselves.
              </p>
            </div>

            {/* Real Ecosystem Hardware Metrics */}
            <div className="doodle-card rounded-[32px] p-8 sm:p-10 border-2 border-white shadow-[6px_6px_0_#be185d]">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-4xl sm:text-5xl font-black text-[#00ff87]">11+</div>
                  <div className="text-xs uppercase tracking-wider text-neutral-300 font-black font-mono mt-1">
                    Flagship Apps
                  </div>
                </div>
                <div>
                  <div className="text-4xl sm:text-5xl font-black text-[#be185d]">17+</div>
                  <div className="text-xs uppercase tracking-wider text-neutral-300 font-black font-mono mt-1">
                    Verified APKs
                  </div>
                </div>
                <div>
                  <div className="text-4xl sm:text-5xl font-black text-[#ffd23f]">7</div>
                  <div className="text-xs uppercase tracking-wider text-neutral-300 font-black font-mono mt-1">
                    Core Engineers
                  </div>
                </div>
                <div>
                  <div className="text-4xl sm:text-5xl font-black text-[#00d2ff]">0</div>
                  <div className="text-xs uppercase tracking-wider text-neutral-300 font-black font-mono mt-1">
                    Ad Trackers
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Call to Action */}
            <div className="text-center space-y-6 pt-4">
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Experience the laboratory in your hands
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/products')}
                  className="doodle-btn doodle-btn-green px-8 py-3.5 text-sm font-black text-[#020612]"
                >
                  <DoodleIcon kind="sparkle" size={17} />
                  <span>Explore 11+ Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/downloads')}
                  className="doodle-btn doodle-btn-outline px-8 py-3.5 text-sm font-black text-white hover:text-[#00ff87]"
                >
                  <DoodleIcon kind="bolt" size={17} />
                  <span>Direct Binary Vault (17+ APKs)</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="doodle-btn doodle-btn-pink px-7 py-3.5 text-sm font-black text-white"
                >
                  <span>Work With Us / Quote</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('engineers')}
                  className="doodle-btn doodle-btn-outline px-6 py-3.5 text-xs font-black text-neutral-300 hover:text-white"
                >
                  <Users className="w-4 h-4 text-[#00ff87]" />
                  <span>Meet the {ENGINEERS.length} Engineers</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Official Living Sketchbook Footer */}
      <InixaFooter />
    </div>
  )
}
