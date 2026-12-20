import SingleMenu from '~/components/singleMenu'

export type MenuGroupLayout =
  | 'horizontal'
  | 'vertical'
  | 'grid'
  | 'twoRows'
  | 'featured'
  | 'hero'
  | 'compact'
  | 'ranking'
  | 'spotlight'
  | 'numberedList'
  | 'pills'
  | 'editorialGrid'
  | 'editorialScroll'
  | 'menuBook'

type MenuItem = {
  id: string
  name: string
  fileId: string
  rating?: { value: string; review: string }
  isFavorite?: boolean
  basePrice: number
  realPrice: number
}

type DisplayItem =
  | { type: 'menu'; data: MenuItem }
  | { type: 'skeleton'; id: string }

type Props = {
  isLoading?: boolean
  title: string
  subtitle?: string
  layout?: MenuGroupLayout
  menus: MenuItem[]
  onAdd?: (id: string) => void
  onToggleFavorite?: (id: string) => void
  hideFavorite?: boolean,
}

/* Skeleton sederhana yang menyesuaikan bentuk tiap variant SingleMenu */
const MenuSkeleton = ({
  layout = 'default',
  imageClassName = 'w-full h-32',
  minimal = false
}: {
  layout?: 'default' | 'horizontal' | 'compact' | 'overlay' | 'pill' | 'editorial' | 'textOnly'
  imageClassName?: string
  minimal?: boolean
}) => {
  const pulse = 'animate-pulse bg-gray-200 dark:bg-gray-700 rounded'

  if (layout === 'pill') {
    return <div className={`${pulse} h-10 w-full rounded-full`} />
  }

  if (layout === 'textOnly') {
    return (
      <div className="flex items-center justify-between py-3 gap-4">
        <div className="flex-1 flex flex-col gap-2">
          <div className={`${pulse} h-4 w-2/3`} />
          {!minimal && <div className={`${pulse} h-3 w-1/3`} />}
        </div>
        <div className={`${pulse} h-4 w-16 shrink-0`} />
      </div>
    )
  }

  if (layout === 'compact') {
    return (
      <div className="flex items-center gap-3 p-2 rounded-lg border border-theme-border">
        <div className={`${pulse} w-14 h-14 shrink-0 rounded-md`} />
        <div className="flex-1 flex flex-col gap-2">
          <div className={`${pulse} h-4 w-3/4`} />
          <div className={`${pulse} h-3 w-1/2`} />
        </div>
        <div className={`${pulse} w-7 h-7 shrink-0 rounded-full`} />
      </div>
    )
  }

  if (layout === 'horizontal') {
    return (
      <div className="flex gap-3 items-start">
        <div className={`${pulse} shrink-0 rounded-lg ${imageClassName}`} />
        <div className="flex-1 flex flex-col gap-2 pt-1">
          <div className={`${pulse} h-4 w-3/4`} />
          <div className={`${pulse} h-3 w-1/2`} />
          <div className={`${pulse} h-4 w-1/3 mt-2`} />
        </div>
      </div>
    )
  }

  if (layout === 'overlay') {
    return <div className={`${pulse} rounded-xl ${imageClassName}`} />
  }

  // default & editorial
  return (
    <div className="flex flex-col gap-2">
      <div className={`${pulse} rounded-lg ${imageClassName}`} />
      <div className={`${pulse} h-4 w-3/4`} />
      <div className={`${pulse} h-3 w-1/2`} />
    </div>
  )
}

/* Jumlah skeleton awal saat menus masih kosong */
const getInitialSkeletonCount = (layout: MenuGroupLayout): number => {
  switch (layout) {
    case 'featured':
      return 3
    case 'spotlight':
      return 4
    case 'hero':
      return 2
    case 'twoRows':
      return 6
    default:
      return 4
  }
}

const MenuGroupDisplay = ({
  isLoading = false,
  title,
  subtitle,
  layout = 'horizontal',
  menus,
  onAdd,
  onToggleFavorite,
  hideFavorite = false,
}: Props) => {
  const toProps = (item: MenuItem) => ({
    fileId: item.fileId,
    name: item.name,
    basePrice: item.basePrice,
    realPrice: item.realPrice,
    rating: item.rating?.value,
    totalReview: item.rating?.review,
    isFavorite: item.isFavorite,
    onToggleFavorite: () => onToggleFavorite?.(item.id),
    onAdd: () => onAdd?.(item?.id),
    hideFavorite
  })

  // Susun daftar item berdasarkan kondisi isLoading & menus.length
  const items: DisplayItem[] = menus.map((data) => ({ type: 'menu', data }))

  if (isLoading) {
    const skeletonCount = menus.length === 0 ? getInitialSkeletonCount(layout) : 1
    for (let i = 0; i < skeletonCount; i++) {
      items.push({ type: 'skeleton', id: `skeleton-${i}` })
    }
  }

  const renderItem = (
    entry: DisplayItem,
    opts?: {
      layout?: 'default' | 'horizontal' | 'compact' | 'overlay' | 'pill' | 'editorial' | 'textOnly'
      imageClassName?: string
      minimal?: boolean
      rank?: number
    }
  ) => {
    if (entry.type === 'skeleton') {
      return (
        <MenuSkeleton
          layout={opts?.layout}
          imageClassName={opts?.imageClassName}
          minimal={opts?.minimal}
        />
      )
    }

    return (
      <SingleMenu
        {...toProps(entry.data)}
        layout={opts?.layout === 'default' ? undefined : opts?.layout}
        imageClassName={opts?.imageClassName}
        minimal={opts?.minimal}
        rank={opts?.rank}
      />
    )
  }

  const getKey = (entry: DisplayItem) => (entry.type === 'menu' ? entry.data.id : entry.id)

  const renderBody = () => {
    switch (layout) {
      case 'pills':
        return (
          <div className="flex flex-col gap-2">
            {items.map((entry) => (
              <div key={getKey(entry)} className="w-full sm:w-auto sm:min-w-60">
                {renderItem(entry, { layout: 'pill' })}
              </div>
            ))}
          </div>
        )

      case 'editorialGrid':
        return (
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {items.map((entry) => (
              <div key={getKey(entry)}>
                {renderItem(entry, { layout: 'editorial', imageClassName: 'w-full h-44' })}
              </div>
            ))}
          </div>
        )

      case 'editorialScroll':
        return (
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
            {items.map((entry) => (
              <div key={getKey(entry)} className="snap-start shrink-0 w-60">
                {renderItem(entry, { layout: 'editorial', imageClassName: 'w-full h-56' })}
              </div>
            ))}
          </div>
        )

      case 'menuBook':
        return (
          <div className="rounded-xl border border-theme-border bg-theme-surface px-4 divide-y divide-dashed divide-theme-border">
            {items.map((entry) => (
              <div key={getKey(entry)}>
                {renderItem(entry, { layout: 'textOnly', minimal: true })}
              </div>
            ))}
          </div>
        )

      case 'twoRows':
        return (
          <div className="grid grid-rows-2 grid-flow-col auto-cols-76 gap-3 overflow-x-auto thin-scrollbar pb-3">
            {items.map((entry) => (
              <div key={getKey(entry)}>{renderItem(entry, { layout: 'compact' })}</div>
            ))}
          </div>
        )

      case 'featured': {
        const [first, ...rest] = items
        return (
          <div className="flex flex-col gap-3 md:gap-5">
            {first && renderItem(first, { layout: 'overlay', imageClassName: 'w-full h-52' })}
            <div className="grid grid-cols-2 gap-3 md:gap-5">
              {rest.map((entry) => (
                <div key={getKey(entry)}>
                  {renderItem(entry, { imageClassName: 'w-full h-32' })}
                </div>
              ))}
            </div>
          </div>
        )
      }

      case 'hero':
        return (
          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1">
            {items.map((entry) => (
              <div key={getKey(entry)} className="snap-center shrink-0 w-[85%] md:w-96">
                {renderItem(entry, { layout: 'overlay', imageClassName: 'w-full h-48' })}
              </div>
            ))}
          </div>
        )

      case 'compact':
        return (
          <div className="flex flex-col gap-2">
            {items.map((entry) => (
              <div key={getKey(entry)}>{renderItem(entry, { layout: 'compact' })}</div>
            ))}
          </div>
        )

      case 'ranking':
        return (
          <div className="flex flex-col gap-2">
            {items.map((entry, index) => (
              <div key={getKey(entry)}>
                {renderItem(entry, { layout: 'compact', rank: index + 1 })}
              </div>
            ))}
          </div>
        )

      case 'vertical':
        return (
          <div className="flex flex-col gap-3 md:gap-5">
            {items.map((entry) => (
              <div key={getKey(entry)}>
                {renderItem(entry, { layout: 'horizontal', imageClassName: 'w-40 h-40' })}
              </div>
            ))}
          </div>
        )

      case 'grid':
        return (
          <div className="grid grid-cols-2 gap-3 md:gap-5">
            {items.map((entry) => (
              <div key={getKey(entry)}>{renderItem(entry, { imageClassName: 'w-full h-40' })}</div>
            ))}
          </div>
        )

      case 'spotlight': {
        const [first, ...rest] = items
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
            {first &&
              renderItem(first, {
                layout: 'overlay',
                imageClassName: 'w-full h-52 md:h-full md:min-h-80'
              })}

            <div className="flex flex-col gap-2 md:gap-3">
              {rest.map((entry) => (
                <div key={getKey(entry)}>{renderItem(entry, { layout: 'compact' })}</div>
              ))}
            </div>
          </div>
        )
      }

      case 'numberedList':
        return (
          <div className="flex flex-col gap-3">
            {items.map((entry, index) => (
              <div key={getKey(entry)} className="flex items-center gap-3">
                <span className="w-7 shrink-0 text-center text-sm font-bold text-theme-text-muted">
                  {index + 1}.
                </span>
                <div className="flex-1 min-w-0">
                  {renderItem(entry, {
                    layout: 'horizontal',
                    imageClassName: 'w-20 h-20 md:w-24 md:h-24'
                  })}
                </div>
              </div>
            ))}
          </div>
        )

      case 'horizontal':
      default:
        return (
          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory thin-scrollbar">
            {items.map((entry) => (
              <div key={getKey(entry)} className="snap-start shrink-0 w-44">
                {renderItem(entry, { imageClassName: 'w-full h-32' })}
              </div>
            ))}
          </div>
        )
    }
  }

  const isInitialLoading = isLoading && menus.length === 0

  return (
    <div className="w-full flex flex-col">
      <div className={`flex flex-col ${isInitialLoading ? 'gap-1.5' : 'gap-0 pb-3'} ${layout === 'numberedList' ? 'items-center' : ''}`}>
        {isInitialLoading ? (
          <>
            <div className="skeleton-shimmer h-5 w-40 rounded" />
            <div className="skeleton-shimmer h-4 w-56 rounded" />
          </>
        ) : (
          <>
            <span className="font-bold text-base text-main">{title}</span>
            {subtitle && <span className="font-light text-sm text-main">{subtitle}</span>}
          </>
        )}
      </div>
      {renderBody()}
    </div>
  )
}

export default MenuGroupDisplay