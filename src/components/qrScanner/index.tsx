import { useCallback, useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { FaArrowsRotate } from 'react-icons/fa6'
import { PiFlipHorizontalFill } from 'react-icons/pi'
import { toast } from 'sonner'

import Button from '~/components/button'

type CameraMode = 'user' | 'environment'

type ScannerStatus =
  | 'initializing'
  | 'scanning'
  | 'scanning-stopped'
  | 'scanned'
  | 'switching-camera'
  | 'flipping-camera'
  | 'error'

interface QRScannerProps {
  onScan: (value: string) => void
}

const TRANSITION_DELAY = 500

const scannerStatusConfig: Record<
  ScannerStatus,
  { label: string; className: string }
> = {
  initializing: {
    label: 'Initializing scanner...',
    className: 'text-yellow-500',
  },
  scanning: {
    label: 'Scanner Active',
    className: 'text-green-500',
  },
  'scanning-stopped': {
    label: 'Scanning stopped',
    className: 'text-gray-500',
  },
  scanned: {
    label: 'QR Code scanned successfully',
    className: 'text-green-500',
  },
  'switching-camera': {
    label: 'Switching camera...',
    className: 'text-yellow-500',
  },
  'flipping-camera': {
    label: 'Flipping camera...',
    className: 'text-yellow-500',
  },
  error: {
    label: 'Scanner error',
    className: 'text-red-500',
  },
}

const forceStopCameraTracks = () => {
  const video = document.querySelector<HTMLVideoElement>('#qr-reader video')
  const stream = video?.srcObject as MediaStream | null

  if (stream) {
    stream.getTracks().forEach((track) => {
      track.stop()
    })
    if (video) {
      video.srcObject = null
    }
  }
}

const QRScanner = ({ onScan }: QRScannerProps) => {
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const onScanRef = useRef(onScan)
  const queueRef = useRef<Promise<void>>(Promise.resolve())
  const hasScannedRef = useRef(false)
  const isMountedRef = useRef(false)
  const flipTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [scannerStatus, setScannerStatus] =
    useState<ScannerStatus>('initializing')

  const [isFlipped, setIsFlipped] = useState(false)
  const [camera, setCamera] = useState<CameraMode>('environment')

  const isRunning = scannerStatus === 'scanning'

  const isBusy =
    scannerStatus === 'initializing' ||
    scannerStatus === 'switching-camera' ||
    scannerStatus === 'flipping-camera'

  const enqueue = useCallback((task: () => Promise<void>) => {
    const operation = queueRef.current.then(task)

    queueRef.current = operation.catch((error) => {
      console.error('Scanner queue error:', error)
    })

    return operation
  }, [])

  const getScannerConfig = useCallback(
    () => ({
      fps: 10,
      qrbox: (viewfinderWidth: number, viewfinderHeight: number) => {
        const size = Math.floor(
          Math.min(viewfinderWidth, viewfinderHeight) * 0.75,
        )

        return {
          width: size,
          height: size,
        }
      },
    }),
    [],
  )

  const showScannerError = useCallback((message: string, error: unknown) => {
    if (!isMountedRef.current) return

    setScannerStatus('error')

    toast.error(message, {
      id: 'qr-scanner-error',
    })

    console.error('Scanner error:', error)
  }, [])

  const handleScan = useCallback((decodedText: string) => {
    if (hasScannedRef.current || !isMountedRef.current) return

    hasScannedRef.current = true

    setScannerStatus('scanned')
    onScanRef.current(decodedText)
  }, [])

  const startScanner = useCallback(
    (scanner: Html5Qrcode, mode: CameraMode) => {
      return enqueue(async () => {
        if (scanner.isScanning) {
          await scanner.stop()
        }

        forceStopCameraTracks()
        hasScannedRef.current = false

        await scanner.start(
          { facingMode: mode },
          getScannerConfig(),
          handleScan,
          () => { },
        )

        if (!isMountedRef.current) {
          if (scanner.isScanning) {
            await scanner.stop()
          }
          forceStopCameraTracks()
          return
        }

        setCamera(mode)
      })
    },
    [enqueue, getScannerConfig, handleScan],
  )

  const switchCamera = async () => {
    const scanner = scannerRef.current

    if (!scanner || !isRunning) return

    const nextCamera: CameraMode =
      camera === 'environment' ? 'user' : 'environment'

    setScannerStatus('switching-camera')

    const startedAt = Date.now()

    try {
      await startScanner(scanner, nextCamera)

      const remaining = Math.max(
        0,
        TRANSITION_DELAY - (Date.now() - startedAt),
      )

      if (remaining > 0) {
        await new Promise((resolve) => setTimeout(resolve, remaining))
      }

      if (isMountedRef.current) {
        setScannerStatus('scanning')
      }
    } catch (error) {
      showScannerError('Error while switching camera', error)
    }
  }

  const flipCamera = () => {
    if (!isRunning) return

    if (flipTimeoutRef.current) {
      clearTimeout(flipTimeoutRef.current)
    }

    setScannerStatus('flipping-camera')
    setIsFlipped((prev) => !prev)

    flipTimeoutRef.current = setTimeout(() => {
      if (isMountedRef.current) {
        setScannerStatus('scanning')
      }

      flipTimeoutRef.current = null
    }, TRANSITION_DELAY)
  }

  const retryScanner = async () => {
    const scanner = scannerRef.current

    if (!scanner || scannerStatus !== 'error') return

    setScannerStatus('initializing')

    try {
      await startScanner(scanner, camera)

      if (!isMountedRef.current) return

      setScannerStatus('scanning')
      toast.success('Scanner successfully initialized')
    } catch (error) {
      showScannerError('Unable to initialize camera', error)
    }
  }

  useEffect(() => {
    onScanRef.current = onScan
  }, [onScan])

  useEffect(() => {
    const scanner = new Html5Qrcode('qr-reader')
    let isCancelled = false

    isMountedRef.current = true
    scannerRef.current = scanner

    const stopAndClear = async () => {
      try {
        if (scanner.isScanning) {
          await scanner.stop()
        }
      } catch (err) {
        console.warn('Error stopping scanner:', err)
      } finally {
        forceStopCameraTracks()
        try {
          scanner.clear()
        } catch {
          // elemen DOM mungkin sudah terhapus saat unmount
        }
      }
    }

    void enqueue(async () => {
      if (isCancelled) return

      try {
        await scanner.start(
          { facingMode: 'environment' },
          getScannerConfig(),
          handleScan,
          () => { },
        )

        if (isCancelled || !isMountedRef.current) {
          await stopAndClear()
          return
        }

        setCamera('environment')
        setScannerStatus('scanning')
      } catch (error) {
        if (!isCancelled) {
          showScannerError('Unable to initialize camera', error)
        }
      }
    })

    return () => {
      isCancelled = true
      isMountedRef.current = false

      if (flipTimeoutRef.current) {
        clearTimeout(flipTimeoutRef.current)
        flipTimeoutRef.current = null
      }

      if (scannerRef.current === scanner) {
        scannerRef.current = null
      }

      // Matikan stream seketika agar indikator kamera langsung mati
      forceStopCameraTracks()

      // Bersihkan state internal html5-qrcode lewat queue
      void enqueue(async () => {
        await stopAndClear()
      })
    }
  }, [enqueue, getScannerConfig, handleScan, showScannerError])

  useEffect(() => {
    const video = document.querySelector<HTMLVideoElement>('#qr-reader video')

    if (video) {
      video.style.transform = isFlipped ? 'scaleX(-1)' : 'scaleX(1)'
    }
  }, [isFlipped])

  const statusConfig = scannerStatusConfig[scannerStatus]

  return (
    <div className="flex h-full min-h-0 flex-col gap-4">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-lg bg-black">
        <div id="qr-reader" />
      </div>

      <div className="flex w-full items-center justify-center gap-2">
        <span className="text-sm text-gray-500">Status:</span>

        <span className={`text-sm font-semibold ${statusConfig.className}`}>
          {statusConfig.label}
        </span>
      </div>

      {scannerStatus === 'error' ? (
        <div className="flex w-full shrink-0 justify-center">
          <Button
            label={
              <div className="flex items-center justify-center gap-3">
                <span>Retry Scanner</span>
                <FaArrowsRotate />
              </div>
            }
            onClick={retryScanner}
          />
        </div>
      ) : (
        <div className="flex w-full shrink-0 flex-row items-center justify-center gap-1">
          <Button
            label={
              <div className="flex w-full flex-row items-center justify-center gap-3">
                <span>Switch Camera</span>
                <FaArrowsRotate
                  className={
                    scannerStatus === 'switching-camera' ? 'animate-spin' : ''
                  }
                />
              </div>
            }
            onClick={switchCamera}
            disabled={!isRunning || isBusy}
          />

          <Button
            label={
              <div className="flex flex-row items-center justify-center gap-3">
                <span>Flip Camera</span>
                <PiFlipHorizontalFill
                  className={`transition-transform duration-300 ${isFlipped ? 'scale-x-100' : '-scale-x-100'
                    }`}
                />
              </div>
            }
            onClick={flipCamera}
            disabled={!isRunning || isBusy}
          />
        </div>
      )}
    </div>
  )
}

export default QRScanner