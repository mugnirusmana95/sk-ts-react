import { FaChevronLeft } from "react-icons/fa6"
import { useNavigate } from 'react-router'

export type TPublicHeaderType = {
  title: string
  hideBack?: boolean
  onBack?: () => void
}

const PublicHeader = ({
  title,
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
        <div
          className="w-fit min-h-full flex items-center justify-center cursor-pointer pr-2"
          onClick={handleBack}
        >
          <FaChevronLeft />
        </div>
      )
    }
  }
  return (
    <div className="w-full h-fit flex flex-row gap-3 p-3 sm:p-4 md:p-5 bg-theme-surface text-theme-text shadow-sm transition-colors duration-300 border border-theme-border rounded-md">
      {renderBackHandle()}

      <span className="font-bold text-lg">{title}</span>
    </div>
  )
}

export default PublicHeader