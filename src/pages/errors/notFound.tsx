import { useNavigate } from 'react-router'
import { MdRestaurantMenu, MdArrowBack, MdHome } from 'react-icons/md'

import Button from '~/components/button'

const NotFoundPage = () => {
  const navigate = useNavigate()
  const hasHistory = (window.history.state?.idx ?? 0) > 0

  return (
    <div className="w-full flex-1 min-h-0 flex items-center justify-center p-4 pb-24">
      <div className="w-full max-w-sm rounded-2xl border border-theme-border bg-theme-surface shadow-sm p-6 flex flex-col items-center text-center gap-5">
        {/* Ilustrasi Ikon + Badge 404 */}
        <div className="relative flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-theme-accent-soft flex items-center justify-center">
            <MdRestaurantMenu className="text-5xl text-theme-accent" />
          </div>
          <span className="absolute -bottom-2 px-3 py-0.5 rounded-full bg-theme-accent text-theme-on-accent text-xs font-extrabold tracking-wider shadow-sm">
            404
          </span>
        </div>

        <div className="flex flex-col gap-1.5 mt-1">
          <h1 className="text-xl font-extrabold text-theme-text">
            Halaman Tidak Ditemukan
          </h1>
          <p className="text-sm text-theme-text-muted leading-relaxed">
            Maaf, halaman yang kamu cari tidak tersedia atau mungkin sudah dipindahkan.
          </p>
        </div>

        <div className="w-full flex flex-col gap-2.5 pt-1">
          <Button
            label={
              <span className="inline-flex items-center justify-center gap-2">
                <MdHome className="text-lg" />
                Kembali ke Beranda
              </span>
            }
            isWidthFull
            onClick={() => navigate('/')}
          />

          {hasHistory && (
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-theme-border bg-theme-surface hover:bg-theme-secondary text-sm font-semibold text-theme-text transition-colors cursor-pointer"
            >
              <MdArrowBack className="text-lg" />
              Halaman Sebelumnya
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage