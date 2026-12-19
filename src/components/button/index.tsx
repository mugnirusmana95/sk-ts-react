import type { ComponentProps } from 'react'
import { AiOutlineLoading3Quarters } from 'react-icons/ai'

export type TButtonType = 'primary' | 'danger' | 'info' | 'success' | 'reset' | 'warning' | 'theme' | null

type ButtonProps = Omit<ComponentProps<'button'>, 'name'> & {
  isLoading?: boolean
  variant?: TButtonType
  isWidthFull?: boolean
  label?: React.ReactNode
}

const variantClasses: Record<Exclude<TButtonType, null>, string> = {
  theme:
    'border-theme-accent bg-theme-accent text-theme-on-accent hover:bg-theme-accent-hover hover:border-theme-accent-hover ' +
    'active:bg-theme-accent-hover active:border-theme-accent-hover active:brightness-90',
  primary:
    'border-theme-accent bg-theme-accent text-theme-on-accent hover:bg-theme-accent-hover hover:border-theme-accent-hover ' +
    'active:bg-theme-accent-hover active:border-theme-accent-hover active:brightness-90',
  danger: 'border-danger bg-danger text-theme-on-accent hover:opacity-90 active:opacity-75 active:brightness-90',
  warning: 'border-warning bg-warning text-theme-on-accent hover:opacity-90 active:opacity-75 active:brightness-90',
  info: 'border-info bg-info text-theme-on-accent hover:opacity-90 active:opacity-75 active:brightness-90',
  success: 'border-success bg-success text-theme-on-accent hover:opacity-90 active:opacity-75 active:brightness-90',
  reset: 'border-theme-border bg-theme-secondary text-theme-text hover:bg-theme-hover active:bg-theme-hover active:brightness-95',
}

const baseClass =
  'transition-all duration-150 gap-1 border outline-none p-2 rounded cursor-pointer min-w-16 flex items-center justify-center ' +
  'hover:shadow-md active:scale-95 active:shadow-none ' +
  'disabled:bg-theme-hover disabled:border-theme-border disabled:text-theme-text-muted disabled:opacity-60 disabled:cursor-default disabled:shadow-none disabled:active:scale-100'

const Button = ({
  label,
  isWidthFull = false,
  variant = 'theme',
  disabled,
  isLoading,
  className,
  ...props
}: ButtonProps) => {
  const isDisabled = Boolean(disabled || isLoading)
  const variantClass = variantClasses[variant ?? 'reset']

  return (
    <button
      className={`${isWidthFull ? 'w-full' : 'w-fit'} ${baseClass} ${variantClass} ${className ?? ''}`}
      disabled={isDisabled}
      {...props}
    >
      {isLoading && <AiOutlineLoading3Quarters className="animate-spin" />}
      {label}
    </button>
  )
}

export default Button