import { useMemo } from 'react'

import Button from '~/components/button'
import { RiStarSFill } from 'react-icons/ri'
import { IoHeart, IoHeartOutline } from 'react-icons/io5'

export type SingleMenuProps = {
  name: string
  fileId: string
  basePrice: number
  realPrice: number
  rating?: string
  totalReview?: string
  layout?: 'vertical' | 'horizontal' | 'compact' | 'overlay' | 'pill' | 'editorial' | 'textOnly'
  minimal?: boolean
  imageClassName?: string
  rank?: number
  isFavorite?: boolean
  onToggleFavorite?: () => void
  onAdd?: () => void
  hideFavorite?: boolean
}

const formatPrice = (price: number) =>
  `Rp${price.toLocaleString('id-ID')}`

type FavoriteButtonProps = {
  isFavorite?: boolean
  onClick?: () => void
  className?: string
  iconClassName?: string
}

const FavoriteButton = ({
  isFavorite = false,
  onClick,
  className = '',
  iconClassName = 'text-base'
}: FavoriteButtonProps) => (
  <button
    type="button"
    aria-label={isFavorite ? 'Hapus dari favorite' : 'Tambah ke favorite'}
    onClick={(e) => {
      e.stopPropagation()
      onClick?.()
    }}
    className={`shrink-0 flex items-center justify-center rounded-full transition-colors duration-200 cursor-pointer ${isFavorite
      ? 'text-theme-accent'
      : 'text-theme-text-muted hover:text-theme-accent'
      } ${className}`}
  >
    {isFavorite ? (
      <IoHeart className={iconClassName} />
    ) : (
      <IoHeartOutline className={iconClassName} />
    )}
  </button>
)

const SingleMenu = ({
  name,
  fileId,
  basePrice,
  realPrice,
  rating = '0',
  totalReview = '0',
  layout = 'vertical',
  minimal,
  imageClassName,
  rank,
  isFavorite = false,
  onToggleFavorite,
  onAdd,
  hideFavorite
}: SingleMenuProps) => {
  const hasDiscount = basePrice > realPrice
  const hasReview = totalReview !== '0'

  const discount = hasDiscount
    ? Math.round(((basePrice - realPrice) / basePrice) * 100)
    : 0

  const imageUrl = useMemo(() => {
    return 'https://dcostseafood.id/wp-content/uploads/2023/04/Nasi-Goreng-telor.jpg'
  }, [fileId])

  if (layout === 'pill') {
    return (
      <div className="h-full flex items-center gap-2 p-1.5 pr-2.5 rounded-full border border-theme-border bg-theme-surface shadow-sm">
        <div
          className={`shrink-0 bg-theme-secondary rounded-full overflow-hidden ${imageClassName ?? 'w-12 h-12'}`}
        >
          <img
            src={imageUrl}
            alt={name}
            loading="lazy"
            className="block w-full h-full object-cover"
          />
        </div>

        <div className="min-w-0 flex-1 flex flex-col">
          <span className="font-bold text-xs leading-4 text-theme-text line-clamp-1">
            {name}
          </span>
          <span className="text-xs font-extrabold text-theme-accent">
            {formatPrice(realPrice)}
          </span>
        </div>

        {!hideFavorite && <FavoriteButton
          isFavorite={isFavorite}
          onClick={onToggleFavorite}
          className="w-7 h-7 hover:bg-theme-hover"
        />}

        <div className="min-w-8">
          <Button
            label="+"
            onClick={onAdd}
            isWidthFull
            className="shrink-0 w-8 h-8 min-w-0! p-0! rounded-full!"
          />
        </div>
      </div>
    )
  }

  if (layout === 'editorial') {
    return (
      <div className="h-full flex flex-col gap-2">
        <div className="relative w-full overflow-hidden rounded-2xl bg-theme-secondary">
          <div className={`${imageClassName ?? 'w-full h-44'}`}>
            <img
              src={imageUrl}
              alt={name}
              loading="lazy"
              className="block w-full h-full object-cover"
            />
          </div>

          {hasDiscount && (
            <span className="absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-theme-accent text-theme-on-accent shadow-sm">
              -{discount}%
            </span>
          )}

          {!hideFavorite && <FavoriteButton
            isFavorite={isFavorite}
            onClick={onToggleFavorite}
            className="absolute top-2.5 right-2.5 w-8 h-8 bg-theme-surface/80 backdrop-blur-sm border border-theme-border shadow-sm"
            iconClassName="text-lg"
          />}

          <div className="w-full p-2">
            <Button
              label="Tambah +"
              onClick={onAdd}
              isWidthFull
              className="shrink-0 w-8 h-8 min-w-0! p-0! rounded-full!"
            />
          </div>
        </div>

        <div className="flex flex-col gap-0.5 px-0.5">
          <span className="font-bold text-sm leading-5 text-theme-text line-clamp-1">
            {name}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-extrabold text-theme-accent">
              {formatPrice(realPrice)}
            </span>
            {hasDiscount && (
              <span className="text-xs line-through text-theme-text-muted">
                {formatPrice(basePrice)}
              </span>
            )}
            {hasReview && (
              <span className="ml-auto flex items-center gap-0.5 text-[11px] font-semibold text-theme-text">
                <RiStarSFill className="text-warning text-xs" />
                {rating}
              </span>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (layout === 'compact') {
    return (
      <div className="h-full flex items-center gap-3 p-2 rounded-xl border border-theme-border bg-theme-surface shadow-sm">
        {rank !== undefined && (
          <span className="w-6 shrink-0 text-center text-lg font-extrabold text-theme-accent">
            {rank}
          </span>
        )}

        <div
          className={`
            shrink-0 bg-theme-secondary rounded-lg overflow-hidden
            ${imageClassName ?? 'w-16 h-16'}
          `}
        >
          <img
            src={imageUrl}
            alt={name}
            loading="lazy"
            className="block w-full h-full object-cover"
          />
        </div>

        <div className="min-w-0 flex-1 flex flex-col gap-0.5">
          <span className="font-bold text-sm leading-5 text-theme-text line-clamp-1">
            {name}
          </span>

          {hasReview && (
            <div className="flex items-center gap-1">
              <RiStarSFill className="text-warning text-xs shrink-0" />
              <span className="text-xs font-bold text-theme-text">{rating}</span>
              <span className="text-[10px] text-theme-text-muted">({totalReview})</span>
            </div>
          )}

          <div className="flex items-center gap-2">
            <span className="text-sm font-extrabold text-theme-accent">
              {formatPrice(realPrice)}
            </span>
            {hasDiscount && (
              <span className="text-[10px] line-through text-theme-text-muted">
                {formatPrice(basePrice)}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {!hideFavorite && <FavoriteButton
            isFavorite={isFavorite}
            onClick={onToggleFavorite}
            className="w-8 h-8 hover:bg-theme-hover"
            iconClassName="text-lg"
          />}
          <div className="min-w-9">
            <Button
              label="+"
              onClick={onAdd}
              isWidthFull
              className="shrink-0 w-9 h-9 min-w-0! p-0!"
            />
          </div>
        </div>
      </div>
    )
  }

  if (layout === 'textOnly') {
    return (
      <div
        className={`
        flex items-center justify-between gap-3 py-3
        ${minimal ? '' : 'px-3 rounded-xl border border-theme-border bg-theme-surface'}
      `}
      >
        <div className="min-w-0 flex-1 flex flex-col gap-0.5">
          <span className="font-bold text-sm text-theme-text line-clamp-1">
            {name}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-extrabold text-theme-accent">
              {formatPrice(realPrice)}
            </span>
            {hasDiscount && (
              <span className="text-xs line-through text-theme-text-muted">
                {formatPrice(basePrice)}
              </span>
            )}
            {hasReview && (
              <span className="flex items-center gap-0.5 text-[11px] text-theme-text-muted">
                <RiStarSFill className="text-warning text-xs" />
                {rating}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {!hideFavorite && <FavoriteButton
            isFavorite={isFavorite}
            onClick={onToggleFavorite}
            className="w-8 h-8 hover:bg-theme-hover"
            iconClassName="text-lg"
          />}
          <div className="min-w-8">
            <Button
              label="+"
              onClick={onAdd}
              isWidthFull
              className="shrink-0 w-8 h-8 min-w-0! p-0! rounded-full!"
            />
          </div>
        </div>
      </div>
    )
  }

  if (layout === 'overlay') {
    return (
      <div className="relative h-full overflow-hidden rounded-xl bg-theme-secondary shadow-sm">
        <div className={`${imageClassName ?? 'w-full h-48'}`}>
          <img
            src={imageUrl}
            alt={name}
            loading="lazy"
            className="block w-full h-full object-cover"
          />
        </div>

        {hasDiscount && (
          <span className="absolute top-2 left-2 text-[10px] font-bold px-2 py-1 rounded bg-theme-accent text-theme-on-accent">
            -{discount}%
          </span>
        )}

        {!hideFavorite && <FavoriteButton
          isFavorite={isFavorite}
          onClick={onToggleFavorite}
          className="absolute top-2 right-2 w-8 h-8 bg-black/40 backdrop-blur-sm text-white hover:bg-black/60"
          iconClassName="text-lg"
        />}

        <div className="absolute inset-x-0 bottom-0 p-3 pt-12 flex items-end justify-between gap-3 bg-linear-to-t from-black/80 to-transparent">
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="font-bold text-sm leading-5 text-white line-clamp-2">
              {name}
            </span>

            {hasReview && (
              <div className="flex items-center gap-1">
                <RiStarSFill className="text-warning text-xs shrink-0" />
                <span className="text-xs font-bold text-white">{rating}</span>
                <span className="text-[10px] text-white/70">({totalReview})</span>
              </div>
            )}

            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold text-white">
                {formatPrice(realPrice)}
              </span>
              {hasDiscount && (
                <span className="text-xs line-through text-white/60">
                  {formatPrice(basePrice)}
                </span>
              )}
            </div>
          </div>

          <Button label="Tambah +" onClick={onAdd} className="shrink-0" />
        </div>
      </div>
    )
  }

  const isVertical = layout === 'vertical'

  return (
    <div
      className={`
        overflow-hidden rounded-xl
        border border-theme-border
        bg-theme-surface shadow-sm
        h-full
        ${isVertical ? 'flex flex-col' : 'flex flex-row gap-3 p-2'}
      `}
    >
      <div
        className={`
          relative shrink-0 bg-theme-secondary
          overflow-hidden
          ${imageClassName ?? (isVertical ? 'w-full h-40' : 'w-24 h-24')}
          ${isVertical ? '' : 'rounded-lg'}
        `}
      >
        <img
          src={imageUrl}
          alt={name}
          loading="lazy"
          className="block w-full h-full object-cover"
        />

        {isVertical && !hideFavorite && (
          <FavoriteButton
            isFavorite={isFavorite}
            onClick={onToggleFavorite}
            className="absolute top-2 right-2 w-8 h-8 bg-theme-surface/80 backdrop-blur-sm border border-theme-border shadow-sm"
            iconClassName="text-lg"
          />
        )}
      </div>

      <div
        className={`
          min-w-0 flex flex-col gap-2
          ${isVertical ? 'flex-1 p-3' : 'flex-1 justify-end items-start'}
        `}
      >
        <div className="w-full flex items-start justify-between gap-2">
          <span
            className={`
              font-bold text-sm leading-5 text-theme-text line-clamp-2 flex-1
              ${isVertical ? 'min-h-10' : ''}
            `}
          >
            {name}
          </span>

          {!isVertical && !hideFavorite && (
            <FavoriteButton
              isFavorite={isFavorite}
              onClick={onToggleFavorite}
              className="w-7 h-7 hover:bg-theme-hover"
              iconClassName="text-lg"
            />
          )}
        </div>

        <div className="w-full flex flex-col gap-2 mt-auto">
          {hasReview && (
            <div className="flex items-center gap-1">
              <RiStarSFill className="text-warning text-sm shrink-0" />
              <span className="text-xs font-bold text-theme-text">{rating}</span>
              <span className="text-[10px] text-theme-text-muted">
                ({totalReview} Review)
              </span>
            </div>
          )}

          <div className="flex flex-col gap-0.5">
            {(hasDiscount || isVertical) && (
              <div
                className={`flex items-center gap-2 h-5 ${hasDiscount ? '' : 'invisible'}`}
                aria-hidden={!hasDiscount}
              >
                <span className="text-xs line-through text-theme-text-muted">
                  {formatPrice(basePrice)}
                </span>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-theme-accent-soft text-theme-accent">
                  -{discount}%
                </span>
              </div>
            )}

            <span className="text-lg font-extrabold text-theme-accent">
              {formatPrice(realPrice)}
            </span>
          </div>

          <Button label="Tambah +" isWidthFull onClick={onAdd} />
        </div>
      </div>
    </div>
  )
}

export default SingleMenu