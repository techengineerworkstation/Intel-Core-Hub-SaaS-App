import clsx from 'clsx'
import { CURRENCY_META, setCurrency, useCurrency, type Currency } from '../../lib/pricing'

const OPTIONS: Currency[] = ['NGN', 'USD']

interface CurrencyToggleProps {
  className?: string
  /** Renders a compact version for tight layouts. */
  size?: 'sm' | 'md'
}

/**
 * Segmented control that switches every displayed price between Naira and USD.
 * The choice is persisted to localStorage and shared across the whole app.
 */
export const CurrencyToggle = ({ className, size = 'md' }: CurrencyToggleProps) => {
  const active = useCurrency()

  return (
    <div
      role="group"
      aria-label="Choose currency"
      className={clsx(
        'inline-flex items-center rounded-full border border-metallic-200 bg-metallic-50 p-1',
        size === 'sm' ? 'text-xs' : 'text-sm',
        className,
      )}
    >
      {OPTIONS.map((code) => {
        const meta = CURRENCY_META[code]
        const isActive = code === active
        return (
          <button
            key={code}
            type="button"
            onClick={() => setCurrency(code)}
            aria-pressed={isActive}
            className={clsx(
              'rounded-full px-3 py-1.5 font-medium transition-colors duration-200',
              size === 'sm' ? 'px-2.5 py-1' : 'px-4 py-1.5',
              isActive
                ? 'bg-white text-primary-700 shadow-sm'
                : 'text-metallic-500 hover:text-metallic-700',
            )}
          >
            <span aria-hidden="true">{meta.symbol}</span> {meta.code}
          </button>
        )
      })}
    </div>
  )
}

export default CurrencyToggle
