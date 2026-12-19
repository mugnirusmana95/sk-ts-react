import { useState, useMemo } from 'react'
import { RiStarSFill } from 'react-icons/ri'
import { IoHeart, IoHeartOutline, IoRemove, IoAdd } from 'react-icons/io5'

import { formatNumber } from '~/lib/number'

import PublicHeader from '~/components/header/public'
import FormCheckbox from '~/components/formCheckbox'
import FormInput from '~/components/formInput'

export type MenuMetaOption = {
  id: string
  name: string
  addiionalPrice: number
}

export type MenuMetaGroup = {
  id: string
  name: string
  minSelect: number
  maxSelect: number
  options: MenuMetaOption[]
}

export type MenuDetailItem = {
  id: string
  name: string
  fileId: string
  description?: string
  rating?: {
    value: string
    review: string
  }
  isFavorite?: boolean
  basePrice: number
  realPrice: number
  meta?: MenuMetaGroup[]
}

const dummyMenuDetail: MenuDetailItem = {
  id: 'uuid-1',
  fileId: 'uuid-1',
  name: 'Nasi Goreng Spesial Jawa Selatan',
  description:
    'Nasi goreng khas Jawa Selatan dengan bumbu rempah pilihan, kecap manis, potongan ayam suwir, telur mata sapi, acar segar, dan kerupuk renyah.',
  rating: {
    value: '4.8',
    review: '2.2K'
  },
  isFavorite: true,
  basePrice: 25000,
  realPrice: 20000,
  meta: [
    {
      id: 'uuid-1',
      name: 'Level Pedas',
      minSelect: 1,
      maxSelect: 1,
      options: [
        { id: 'uuid-1', name: 'Level 1', addiionalPrice: 0 },
        { id: 'uuid-2', name: 'Level 2', addiionalPrice: 1000 },
        { id: 'uuid-3', name: 'Level 3', addiionalPrice: 5000 }
      ]
    },
    {
      id: 'uuid-2',
      name: 'Toping',
      minSelect: 1,
      maxSelect: 5,
      options: [
        { id: 'uuid-1', name: 'Tanpa Tambahan Toping', addiionalPrice: 0 },
        { id: 'uuid-2', name: 'Ati Ampela', addiionalPrice: 2000 },
        { id: 'uuid-3', name: 'Telur Dadar', addiionalPrice: 2000 },
        { id: 'uuid-4', name: 'Sosis', addiionalPrice: 2000 },
        { id: 'uuid-5', name: 'Sosis', addiionalPrice: 2000 }
      ]
    }
  ]
}

const PLACEHOLDER_IMAGE =
  'https://dcostseafood.id/wp-content/uploads/2023/04/Nasi-Goreng-telor.jpg'

const MenuDetailPage = () => {
  // Nanti diganti dengan data dari API / useParams()
  const menu = dummyMenuDetail

  const [isFavorite, setIsFavorite] = useState<boolean>(menu.isFavorite ?? false)

  // State menyimpan array option.id per meta.id -> { [metaId]: optionId[] }
  const [selectedMeta, setSelectedMeta] = useState<Record<string, string[]>>({})
  // State menyimpan catatan opsional per meta.id -> { [metaId]: string }
  const [metaNotes, setMetaNotes] = useState<Record<string, string>>({})
  // State catatan lainnya (opsional)
  const [otherNote, setOtherNote] = useState<string>('')
  // State QTY
  const [qty, setQty] = useState<number>(1)

  const hasDiscount = menu.basePrice > menu.realPrice
  const hasReview = Boolean(menu.rating && menu.rating.review !== '0')

  const discount = hasDiscount
    ? Math.round(((menu.basePrice - menu.realPrice) / menu.basePrice) * 100)
    : 0

  const imageUrl = useMemo(() => {
    // TODO: ganti dengan helper URL file API menggunakan menu.fileId
    return PLACEHOLDER_IMAGE
  }, [menu.fileId])

  const handleToggleFavorite = () => {
    setIsFavorite((prev) => !prev)
    // TODO: panggil API toggle favorite menggunakan menu.id
  }

  const handleSelectOption = (group: MenuMetaGroup, optionId: string) => {
    setSelectedMeta((prev) => {
      const current = prev[group.id] ?? []
      const isSingle = group.maxSelect === 1

      if (isSingle) {
        return {
          ...prev,
          [group.id]: [optionId]
        }
      }

      const isAlreadySelected = current.includes(optionId)

      if (isAlreadySelected) {
        return {
          ...prev,
          [group.id]: current.filter((id) => id !== optionId)
        }
      }

      if (current.length >= group.maxSelect) {
        return prev
      }

      return {
        ...prev,
        [group.id]: [...current, optionId]
      }
    })
  }

  const handleNoteChange = (groupId: string, value: string) => {
    setMetaNotes((prev) => ({
      ...prev,
      [groupId]: value
    }))
  }

  const handleDecreaseQty = () => {
    setQty((prev) => (prev > 1 ? prev - 1 : 1))
  }

  const handleIncreaseQty = () => {
    setQty((prev) => prev + 1)
  }

  return (
    <div className="w-full h-dvh flex flex-col">
      <PublicHeader
        title="Detail Menu"
        subtitle={menu.name}
      />

      <div className="w-full flex-1 min-h-0 flex flex-col gap-6 md:gap-8 overflow-y-auto thin-scrollbar pb-24">
        <div className="relative h-64 w-full shrink-0 bg-theme-secondary md:h-80">
          <img
            src={imageUrl}
            alt={menu.name}
            className="block h-full w-full object-cover"
          />

          {hasDiscount && (
            <span className="absolute top-3 left-3 rounded-full bg-theme-accent px-2.5 py-1 text-xs font-bold text-theme-on-accent shadow-sm">
              -{discount}%
            </span>
          )}

          <button
            type="button"
            aria-label={isFavorite ? 'Hapus dari favorite' : 'Tambah ke favorite'}
            onClick={handleToggleFavorite}
            className={`absolute top-3 right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-theme-border bg-theme-surface/85 shadow-sm backdrop-blur-sm transition-colors duration-200 ${isFavorite
              ? 'text-theme-accent'
              : 'text-theme-text-muted hover:text-theme-accent'
              }`}
          >
            {isFavorite ? (
              <IoHeart className="text-xl" />
            ) : (
              <IoHeartOutline className="text-xl" />
            )}
          </button>
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <h1 className="text-xl font-bold leading-snug text-theme-text md:text-2xl">
            {menu.name}
          </h1>

          {hasReview && menu.rating && (
            <div className="flex items-center gap-1.5">
              <RiStarSFill className="text-lg text-warning" />
              <span className="text-sm font-bold text-theme-text">
                {menu.rating.value}
              </span>
              <span className="text-xs text-theme-text-muted">
                ({menu.rating.review} Review)
              </span>
            </div>
          )}

          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl font-extrabold text-theme-accent">
              Rp{formatNumber(menu.realPrice)}
            </span>
            {hasDiscount && (
              <span className="text-sm line-through text-theme-text-muted">
                Rp{formatNumber(menu.basePrice)}
              </span>
            )}
          </div>

          {/* {menu.description && (
            <p className="mt-1 text-sm leading-relaxed text-theme-text-muted whitespace-pre-line">
              {menu.description}
            </p>
          )} */}
        </div>

        {menu.meta && menu.meta.length > 0 && (
          <div className="mt-5 flex flex-col gap-4">
            {menu.meta.map((group) => {
              const selectedIds = selectedMeta[group.id] ?? []
              const isSingle = group.maxSelect === 1
              const isMaxReached = !isSingle && selectedIds.length >= group.maxSelect

              return (
                <div
                  key={group.id}
                  className="flex flex-col gap-3 rounded-xl border border-theme-border bg-theme-surface p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-bold text-theme-text">
                        {group.name}
                      </span>
                      <span className="text-xs text-theme-text-muted">
                        {isSingle
                          ? 'Wajib • Pilih 1'
                          : `Wajib • Pilih min ${group.minSelect}, maks ${group.maxSelect}`}
                      </span>
                    </div>

                    <span className="shrink-0 rounded-full bg-theme-accent-soft px-2 py-0.5 text-[11px] font-semibold text-theme-accent">
                      {selectedIds.length}/{group.maxSelect}
                    </span>
                  </div>

                  <div className="flex flex-col divide-y divide-theme-border">
                    {group.options.map((option) => {
                      const isChecked = selectedIds.includes(option.id)
                      const isDisabled = isMaxReached && !isChecked

                      return (
                        <div
                          key={option.id}
                          onClick={() => {
                            if (!isDisabled) handleSelectOption(group, option.id)
                          }}
                          className={`flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0 ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                            }`}
                        >
                          <div className="min-w-0 flex-1 pointer-events-none">
                            <FormCheckbox
                              circle={isSingle}
                              checked={isChecked}
                              disabled={isDisabled}
                              label={option.name}
                              onChange={() => { }}
                            />
                          </div>

                          <span className="shrink-0 text-xs font-semibold text-theme-text-muted">
                            {option.addiionalPrice > 0
                              ? `+Rp${formatNumber(option.addiionalPrice)}`
                              : 'Gratis'}
                          </span>
                        </div>
                      )
                    })}
                  </div>

                  <div className="border-t border-theme-border pt-3">
                    <FormInput
                      name={`note-${group.id}`}
                      label="Catatan (Opsional)"
                      placeholder={`Tambahkan catatan untuk ${group.name.toLowerCase()}...`}
                      value={metaNotes[group.id] ?? ''}
                      onChange={(e) => handleNoteChange(group.id, e.target.value)}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <div className="mt-5 flex flex-col gap-4">
          <div className="flex items-center justify-between rounded-xl border border-theme-border bg-theme-surface p-3.5">
            <span className="text-sm font-bold text-theme-text">Jumlah</span>

            <div className="flex items-center gap-3 rounded-xl border border-theme-border bg-theme-surface px-2 py-1">
              <button
                type="button"
                aria-label="Kurangi jumlah"
                onClick={handleDecreaseQty}
                disabled={qty <= 1}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-theme-text transition-colors hover:bg-theme-hover disabled:cursor-not-allowed disabled:opacity-40"
              >
                <IoRemove className="text-lg" />
              </button>

              <span className="min-w-6 text-center text-sm font-bold text-theme-text">
                {qty}
              </span>

              <button
                type="button"
                aria-label="Tambah jumlah"
                onClick={handleIncreaseQty}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-theme-text transition-colors hover:bg-theme-hover"
              >
                <IoAdd className="text-lg" />
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-theme-border bg-theme-surface p-3.5">
            <FormInput
              name="otherNote"
              label="Catatan Lainnya (Opsional)"
              placeholder="Contoh: Tanpa bawang goreng, sendok dipisah..."
              value={otherNote}
              onChange={(e) => setOtherNote(e.target.value)}
            />
          </div>

          {/* Total Harga (Statik) */}
          <div className="flex items-center justify-between rounded-xl border border-theme-border bg-theme-surface p-3.5">
            <span className="text-sm font-bold text-theme-text">Total Harga</span>
            <span className="text-lg font-extrabold text-theme-accent">
              Rp20.000
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MenuDetailPage