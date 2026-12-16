import React from 'react'

interface InixaBrandMarkProps {
  variant?: 'nav' | 'hero' | 'seal' | 'mini'
  size?: number
  className?: string
  showWordmark?: boolean
}

/**
 * Official INIXA Brand Mark — Sculpted Obsidian Orbital Medallion
 * Integrates the official metallic vortex emblem (/inixa-emblem.png)
 * with a GPU-light cyan core radial aura, precision orbital ring,
 * and diagonal chrome specular sweep.
 */
export const InixaBrandMark: React.FC<InixaBrandMarkProps> = ({
  variant = 'seal',
  size,
  className = '',
  showWordmark = false,
}) => {
  const px =
    size ??
    (variant === 'hero'
      ? 92
      : variant === 'seal'
      ? 64
      : variant === 'nav'
      ? 38
      : 22)

  const isHero = variant === 'hero'
  const isMini = variant === 'mini'

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div
        className={`group relative inline-flex items-center justify-center shrink-0 transition-transform duration-300 ${
          isHero
            ? 'rounded-full hover:scale-105'
            : isMini
            ? 'rounded-full'
            : 'rounded-full hover:scale-105'
        }`}
        style={{
          width: px,
          height: px,
          background:
            'radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.22) 0%, rgba(4, 10, 24, 0.96) 65%, #02050e 100%)',
          boxShadow: isHero
            ? '0 0 0 1px rgba(56, 189, 248, 0.38), 0 0 32px -4px rgba(56, 189, 248, 0.42), 0 14px 30px -8px rgba(0, 0, 0, 0.85), inset 0 1px 1px rgba(255, 255, 255, 0.25)'
            : isMini
            ? '0 0 0 1px rgba(56, 189, 248, 0.35), 0 0 10px rgba(56, 189, 248, 0.25)'
            : '0 0 0 1px rgba(56, 189, 248, 0.35), 0 0 18px -2px rgba(56, 189, 248, 0.32), inset 0 1px 1px rgba(255, 255, 255, 0.2)',
        }}
      >
        {/* Subtle rotating orbital ring for Hero & Seal variants */}
        {(isHero || variant === 'seal') && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[5px] rounded-[inherit] border border-dashed border-sky-400/35"
            style={{
              animation: 'spin 28s linear infinite',
              willChange: 'transform',
            }}
          />
        )}

        {/* Inner cyan core backlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-1 rounded-[inherit]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.28) 0%, rgba(0, 255, 135, 0.06) 45%, transparent 75%)',
          }}
        />

        {/* Official INIXA Metallic Vortex Emblem */}
        <img
          src="/inixa-emblem.png"
          alt="INIXA Official Emblem"
          draggable={false}
          loading="eager"
          decoding="async"
          className="relative z-10 w-[82%] h-[82%] object-contain transition-transform duration-500 group-hover:rotate-[14deg]"
          style={{
            filter: isMini
              ? undefined
              : 'drop-shadow(0 0 8px rgba(56, 189, 248, 0.4))',
          }}
        />

        {/* Top specular glass rim highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, transparent 42%)',
          }}
        />
      </div>

      {showWordmark && (
        <img
          src="/inixa-wordmark.png"
          alt="INIXA"
          draggable={false}
          loading="eager"
          decoding="async"
          className="w-auto object-contain select-none"
          style={{
            height: Math.max(14, Math.round(px * 0.4)),
            filter: 'drop-shadow(0 2px 8px rgba(56, 189, 248, 0.22))',
          }}
        />
      )}
    </div>
  )
}

export default InixaBrandMark
