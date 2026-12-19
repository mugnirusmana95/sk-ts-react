type TVariantType = 'primary' | 'danger' | 'info' | 'success' | 'reset' | 'theme' | 'other' | null

const variantClasses: Record<Exclude<TVariantType, null>, string> = {
  theme: 'bg-theme-accent',
  primary: 'bg-theme-accent',
  danger: 'bg-danger',
  info: 'bg-info',
  success: 'bg-success',
  other: 'bg-theme-other',
  reset: 'display:none',
}

const Card = ({ children, variant, rounded = 'rounded-md', border = 'border' }: { children: React.ReactNode, variant?: TVariantType, rounded?: string, border?: string }) => {
  const selectedVariant = variant ?? 'reset'
  const variantClass = variantClasses[selectedVariant]
  const pl = selectedVariant !== 'reset' ? 'ml-1' : ''

  return (
    <div className={`relative ${pl} isolate`}>
      <div className={`absolute top-0 -left-1 w-full h-full ${rounded} z-0`}>
        <div className={`w-full h-full ${rounded} ${variantClass}`} />
      </div>

      <div className={`relative z-10 w-full h-fit p-3 sm:p-4 md:p-5 ${rounded} ${border} border-theme-border bg-theme-surface text-theme-text shadow-sm transition-colors duration-300`}>
        {children}
      </div>
    </div>
  )
}

export default Card
