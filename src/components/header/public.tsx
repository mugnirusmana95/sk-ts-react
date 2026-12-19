import { useNavigate } from 'react-router'
import { MdArrowBack } from 'react-icons/md'

export type TPublicHeaderType = {
  title: string
  icon?: React.ReactNode
  subtitle?: React.ReactNode
  hideBack?: boolean
  onBack?: () => void
}

const PublicHeader = ({
  title,
  icon,
  subtitle,
  hideBack = false,
  onBack,
}: TPublicHeaderType) => {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      navigate(-1)
    }
  }

  const renderBackHandle = () => {
    if (!hideBack) {
      return (
        <button
          type="button"
          onClick={handleBack}
          className="w-9 h-9 rounded-full hover:bg-theme-secondary flex items-center justify-center text-theme-text transition-colors cursor-pointer"
          aria-label="Kembali"
        >
          <MdArrowBack className="text-xl" />
        </button>
      )
    }
  }
  return (
    <div className="shrink-0 min-h-16 flex items-center gap-3 px-4 py-3 bg-theme-surface border-b border-theme-border shadow-xs">
      {renderBackHandle()}

      {icon && (
        <div className="shrink-0 w-10 h-10 rounded-full bg-theme-accent-soft flex items-center justify-center text-theme-accent">
          {icon}
        </div>
      )}

      <div className="flex flex-col min-w-0 flex-1">
        <span className="text-sm font-bold text-theme-text truncate">
          {title}
        </span>

        {subtitle && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-theme-text-muted truncate">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  )
}

export default PublicHeader