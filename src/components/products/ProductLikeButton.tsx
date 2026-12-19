import React from 'react'
import { Heart } from 'lucide-react'
import { useProductLikes } from '../../hooks/useProductLikes'

interface ProductLikeButtonProps {
  productId: string
  className?: string
}

/**
 * Public "Like" button with a live total count. One like per browser, no login.
 * The UI updates optimistically and rolls back if the API call fails.
 */
export const ProductLikeButton: React.FC<ProductLikeButtonProps> = ({
  productId,
  className = '',
}) => {
  const { count, liked, pending, error, toggle } = useProductLikes(productId)
  const loading = count === null
  const disabled = loading || pending

  return (
    <div className={`plb-wrap inline-flex flex-col items-start gap-1 ${className}`}>
      <style>{`
        .plb-wrap .plb-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border-radius: 999px;
          font-size: 13px;
          line-height: 1.2;
          font-weight: 850;
          letter-spacing: -0.01em;
          color: #ffffff;
          background: #040a18;
          border: 2px solid #ffffff;
          box-shadow: 3px 3px 0 #be185d;
          cursor: pointer;
          transition: transform 0.18s cubic-bezier(0.3, 1.4, 0.5, 1),
            box-shadow 0.18s ease, border-color 0.18s ease, background-color 0.18s ease;
        }
        .plb-wrap .plb-btn:hover:not(:disabled) {
          transform: translateY(-2px) rotate(1deg);
          border-color: #00ff87;
          box-shadow: 5px 5px 0 #00ff87;
        }
        .plb-wrap .plb-btn:active:not(:disabled) {
          transform: translateY(2px);
          box-shadow: 1px 1px 0 #00ff87;
        }
        .plb-wrap .plb-btn.is-liked {
          background: #be185d;
          border-color: #ffffff;
          color: #ffffff;
          box-shadow: 4px 4px 0 #ffd23f;
        }
        .plb-wrap .plb-btn.is-liked:hover:not(:disabled) {
          border-color: #ffffff;
          box-shadow: 6px 6px 0 #00ff87;
        }
        .plb-wrap .plb-btn:disabled {
          opacity: 0.8;
          cursor: wait;
        }
        @media (prefers-reduced-motion: reduce) {
          .plb-wrap .plb-btn { transition: none; }
        }
      `}</style>

      <button
        type="button"
        onClick={() => void toggle()}
        disabled={disabled}
        aria-pressed={liked}
        aria-busy={pending}
        aria-label={
          liked
            ? `Remove your like. ${count ?? 0} likes so far.`
            : `Like this product. ${count ?? 0} likes so far.`
        }
        className={`plb-btn px-5 py-3 ${liked ? 'is-liked' : ''}`}
      >
        <Heart
          className={`h-4 w-4 transition-transform duration-200 ${
            liked ? 'scale-110 fill-current' : 'text-[#ff6b9d]'
          }`}
        />
        <span>{liked ? 'Liked' : 'Like'}</span>
        <span
          className="rounded-full border border-white/30 bg-black/30 px-2 py-0.5 font-mono tabular-nums"
          aria-live="polite"
        >
          {loading ? '…' : count}
        </span>
      </button>

      {error && (
        <span
          role="alert"
          className="max-w-[260px] text-[11px] font-bold leading-snug text-[#ffd23f]"
        >
          {error}
        </span>
      )}
    </div>
  )
}
