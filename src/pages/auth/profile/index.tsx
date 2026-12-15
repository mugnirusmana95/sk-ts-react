import { useState, useMemo } from 'react'

import { FaSpinner } from 'react-icons/fa'

import PublicHeader from '~/components/header/public'
import Card from '~/components/card'
import Button from '~/components/button'
import Confirmation from '~/components/confirmation'
import { usePublicUserProfile, usePublicUserSignOut } from '~/features/publicUser/hook'

const ProfilePage = () => {
  const [showSignOut, setShowSignOut] = useState<boolean>(false)

  const onPublicUserSignOut = usePublicUserSignOut()
  const propfile = usePublicUserProfile()

  const isPending = useMemo(() => {
    return propfile?.isPending || onPublicUserSignOut?.isPending
  }, [
    propfile?.isPending,
    onPublicUserSignOut?.isPending
  ])

  const data = useMemo(() => {
    return propfile?.data
  }, [propfile?.data])

  const handleSignOut = () => {
    onPublicUserSignOut.mutate()
  }

  return (
    <div className="w-full flex flex-col gap-3 md:gap-5">
      <PublicHeader title="Profile" hideBack />

      <div className="w-full flex-1 min-h-0 flex flex-col gap-3 md:gap-5 overflow-y-auto no-scrollbar pb-10">
        <Card>
          <div className="w-full flex flex-col gap-3">
            <div className="w-full flex flex-row gap-1">
              <span className="w-36">Meja</span>
              <span>{isPending ? <FaSpinner className="animate-spin" /> : data?.table.name}</span>
            </div>

            <div className="w-full flex flex-row gap-1">
              <span className="w-36">Panggilan</span>
              <span>{isPending ? <FaSpinner className="animate-spin" /> : data?.publicUser?.title}</span>
            </div>

            <div className="w-full flex flex-row gap-1">
              <span className="w-36">Nama</span>
              <span>{isPending ? <FaSpinner className="animate-spin" /> : data?.publicUser?.name}</span>
            </div>

            <div className="w-full flex flex-row gap-1">
              <span className="w-36">Nomor Telepon</span>
              <span>{isPending ? <FaSpinner className="animate-spin" /> : `${data?.publicUser?.phoneCode?.code}${data?.publicUser?.phoneNumber}`}</span>
            </div>
          </div>
        </Card>

        <Button label="Keluar" isLoading={isPending} isWidthFull onClick={() => setShowSignOut(true)} />
      </div>


      <Confirmation
        open={showSignOut}
        title="Keluar Aplikasi"
        message="Jika anda keluar dan terdapat transaksi yang belum dibayar, anda hanya dapat melakukan pembayaran menggunakan tunai atau QR manual yang tersedia dikasir, lanjutkan keluar?"
        onClose={() => setShowSignOut(false)}
        isLoading={isPending}
        onConfirm={handleSignOut}
      />
    </div>
  )
}

export default ProfilePage