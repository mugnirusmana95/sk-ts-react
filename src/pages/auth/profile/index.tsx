import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router'
import {
  FaSpinner,
  FaSignOutAlt,
  FaUser,
  FaPhoneAlt,
  FaInfoCircle
} from 'react-icons/fa'
import { MdTableRestaurant, MdBadge } from 'react-icons/md'
import { IoCallOutline, IoChatboxOutline } from "react-icons/io5"

import PublicHeader from '~/components/header/public'
import Card from '~/components/card'
import Button from '~/components/button'
import Confirmation from '~/components/confirmation'
import { usePublicUserProfile, usePublicUserSignOut } from '~/features/publicUser/hook'

const ProfilePage = () => {
  const navigate = useNavigate()

  const [showSignOut, setShowSignOut] = useState<boolean>(false)

  const onPublicUserSignOut = usePublicUserSignOut()
  const profile = usePublicUserProfile()

  const isPending = useMemo(() => {
    return profile?.isPending || onPublicUserSignOut?.isPending
  }, [profile?.isPending, onPublicUserSignOut?.isPending])

  const data = useMemo(() => {
    return profile?.data
  }, [profile?.data])

  const handleSignOut = () => {
    onPublicUserSignOut.mutate()
  }

  const fullName = data?.publicUser?.name || '-'
  const initial = fullName !== '-' ? fullName.charAt(0).toUpperCase() : '?'
  const phone =
    data?.publicUser?.phoneCode?.code && data?.publicUser?.phoneNumber
      ? `${data.publicUser.phoneCode.code}${data.publicUser.phoneNumber}`
      : '-'

  return (
    <div className="w-full h-dvh flex flex-col gap-3 md:gap-5 pb-16">
      <PublicHeader
        title="Profile"
        subtitle={(<>Informasi Data Pelanggan</>
        )}
        hideBack
      />

      <div className="w-full flex-1 min-h-0 flex flex-col gap-16 overflow-y-auto no-scrollbar p-3 md:p-5">
        <Card>
          <div className="flex flex-col items-center text-center py-4 gap-3">
            <div className="w-20 h-20 rounded-full bg-theme-accent-soft border-2 border-theme-accent/20 flex items-center justify-center shadow-sm">
              {isPending ? (
                <FaSpinner className="animate-spin text-2xl text-theme-accent" />
              ) : (
                <span className="text-3xl font-extrabold text-theme-accent">
                  {initial}
                </span>
              )}
            </div>

            <div className="flex flex-col items-center gap-1">
              {isPending ? (
                <div className="h-5 w-32 rounded bg-theme-secondary animate-pulse" />
              ) : (
                <h2 className="text-lg font-bold text-theme-text">
                  {data?.publicUser?.title ? `${data.publicUser.title} ` : ''}
                  {fullName}
                </h2>
              )}

              {/* Badge Meja Aktif */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-theme-accent-soft text-theme-accent text-xs font-semibold">
                <MdTableRestaurant className="text-sm" />
                <span>
                  Meja {isPending ? '...' : data?.table?.name ?? '-'}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Detail Informasi */}
        <Card>
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-theme-text-muted mb-2">
              Informasi Pelanggan
            </span>

            <div className="divide-y divide-theme-border">
              <div className="flex items-center justify-between gap-3 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-theme-secondary flex items-center justify-center text-theme-accent shrink-0">
                    <MdTableRestaurant className="text-lg" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11px] text-theme-text-muted">Nomor Meja</span>
                    <span className="text-sm font-semibold text-theme-text truncate">
                      {isPending ? <FaSpinner className="animate-spin inline" /> : data?.table?.name ?? '-'}
                    </span>
                  </div>
                </div>

                <div className="w-fit flex flex-row gap-1">
                  <button
                    type="button"
                    onClick={() => { }}
                    className="relative shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-theme-accent/20 bg-theme-accent-soft text-theme-accent hover:bg-theme-accent hover:text-theme-on-accent text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <IoCallOutline className="text-sm" />
                    <span>Call Waiter</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate('/chat')}
                    className="relative shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-theme-accent/20 bg-theme-accent-soft text-theme-accent hover:bg-theme-accent hover:text-theme-on-accent text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <IoChatboxOutline className="text-sm" />
                    <span>Chat Room</span>

                    {/* Dot indikator chat baru */}
                    <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 ring-2 ring-theme-surface" />
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-theme-secondary flex items-center justify-center text-theme-accent shrink-0">
                    <MdBadge className="text-lg" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-theme-text-muted">Panggilan</span>
                    <span className="text-sm font-semibold text-theme-text">
                      {isPending ? <FaSpinner className="animate-spin inline" /> : data?.publicUser?.title ?? '-'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-theme-secondary flex items-center justify-center text-theme-accent shrink-0">
                    <FaUser className="text-sm" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-theme-text-muted">Nama</span>
                    <span className="text-sm font-semibold text-theme-text">
                      {isPending ? <FaSpinner className="animate-spin inline" /> : fullName}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-theme-secondary flex items-center justify-center text-theme-accent shrink-0">
                    <FaPhoneAlt className="text-sm" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-theme-text-muted">Nomor Telepon</span>
                    <span className="text-sm font-semibold text-theme-text">
                      {isPending ? <FaSpinner className="animate-spin inline" /> : phone}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex flex-col gap-3 mt-1">
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-theme-accent-soft/60 border border-theme-accent/20 text-xs text-theme-text">
            <FaInfoCircle className="text-theme-accent text-sm shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Pastikan semua pesanan Anda sudah terbayar sebelum keluar dari sesi meja{' '}
              <span className="font-semibold">{data?.table?.name ?? ''}</span>.
            </p>
          </div>

          <Button
            label={
              <span className="inline-flex items-center justify-center gap-2">
                <FaSignOutAlt />
                Keluar Sesi Meja <b>{data?.table?.name}</b>
              </span>
            }
            isLoading={isPending}
            isWidthFull
            onClick={() => setShowSignOut(true)}
          />
        </div>
      </div>

      <Confirmation
        open={showSignOut}
        title="Keluar Aplikasi"
        message="Pastikan semua menu sudah dibayar. Jika keluar dengan tagihan belum lunas, pembayaran hanya bisa dilakukan secara tunai/manual di kasir. Tetap keluar?"
        onClose={() => setShowSignOut(false)}
        isLoading={isPending}
        onConfirm={handleSignOut}
      />
    </div>
  )
}

export default ProfilePage