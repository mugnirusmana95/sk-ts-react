import Card from '~/components/card'
import Button from '~/components/button'
import PublicHeader from '~/components/header/public'

import { RiPencilAi2Line } from 'react-icons/ri'
import { LuScanLine } from "react-icons/lu"
import { MdOutlineArrowRightAlt } from "react-icons/md"
import { useNavigate } from 'react-router'

const HomePage = () => {
  const navigate = useNavigate()

  return (
    <div className="w-full h-dvh flex flex-col gap-3 md:gap-5">
      <PublicHeader
        title="Registrasi Meja"
        subtitle={(<>Pilhan Metode Registrasi Meja</>
        )}
        hideBack
      />

      <div className="w-full flex-1 min-h-0 flex flex-col px-3 md:p-5 gap-3 md:gap-5 overflow-y-auto no-scrollbar pb-5 md:pb-10">
        <Card variant='theme'>
          <div className="w-full flex flex-col gap-3 md:gap-5">
            <div className="w-full flex flex-row gap-3 md:gap-5">
              <div className="w-30 min-h-full bg-theme-secondary text-theme-accent rounded-md flex items-center justify-center">
                <RiPencilAi2Line size={40} />
              </div>
              <div className="w-full flex flex-col gap-3">
                <span className="w-full flex flex-row text-2xl font-semibold">Pilih Meja</span>
                <span className="w-full flex flex-row">Isi nomor meja yang kosong atau sesuai arahan pihak restoran, lalu isi data diri</span>
              </div>
            </div>
            <Button
              isWidthFull
              label={
                <div className="w-full flex flex-row gap-1 items-center justify-center">
                  <span>Pilih</span>
                  <MdOutlineArrowRightAlt size={30} />
                </div>
              }
              onClick={() => navigate('/sign-in')}
            />
          </div>
        </Card>

        <Card variant='other'>
          <div className="w-full flex flex-col gap-3 md:gap-5">
            <div className="w-full flex flex-row gap-3 md:gap-5">
              <div className="w-30 min-h-full bg-theme-other/20 text-theme-other rounded-md flex items-center justify-center">
                <LuScanLine size={40} />
              </div>
              <div className="w-full flex flex-col gap-3">
                <span className="w-full flex flex-row text-2xl font-semibold">Scan QR</span>
                <span className="w-full flex flex-row">Scan QR yang tersedia dimeja, lalu isi data diri</span>
              </div>
            </div>
            <Button
              isWidthFull
              label={
                <div className="w-full flex flex-row gap-1 items-center justify-center">
                  <span>Scan</span>
                  <MdOutlineArrowRightAlt size={30} />
                </div>
              }
              onClick={() => navigate('/scan-qr')}
            />
          </div>
        </Card>
      </div>

    </div>
  )
}

export default HomePage
