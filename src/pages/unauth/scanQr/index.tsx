import Card from '~/components/card'
import QrScanner from '~/components/qrScanner'
import PublicHeader from '~/components/header/public'

import { MdOutlineTipsAndUpdates } from 'react-icons/md'

const ScanQrPage = () => {
  const handleScan = (value: string) => {
    console.log('onScan ', value)
  }

  return (
    <div className="w-full h-dvh flex flex-col gap-3 md:gap-5">
      <PublicHeader
        title="Scan QR Code"
        subtitle={<>Pindah QR code yang tersedia</>}
      />

      <div className="w-full flex-1 min-h-0 flex flex-col gap-3 p-3 md:p-5 md:gap-5 overflow-y-auto no-scrollbar pb-10">
        <Card>
          <div className="h-80 md:h-97 lg:h-120">
            <QrScanner onScan={handleScan} />
          </div>
        </Card>

        <Card>
          <div className="w-full flex flex-col gap-3">
            <div className="w-full flex flex-row gap-3 text-theme-accent font-bold items-center">
              <MdOutlineTipsAndUpdates />
              <span>Tips memindai</span>
            </div>

            <span>
              Pastikan QR Code berada dalam frame, kamera tidak goyang, dan
              pencahayaan cukup. Lorem ipsum dolor sit amet, consectetur
              adipisicing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua.
            </span>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ScanQrPage