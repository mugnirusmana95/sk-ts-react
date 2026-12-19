import { useState, useMemo, useRef } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { CiGrid32, CiCircleList, CiHeart } from 'react-icons/ci'

import { formatNumber } from '~/lib/number'

import { zodResolver } from '@hookform/resolvers/zod'
import { favoriteFilterSchema, type TFavoriteFilterSchema } from '~/validators/favoriteFilter'

import PublicHeader from '~/components/header/public'
import Accordion from '~/components/accordion'
import MenuGroupDisplay from '~/components/menuGroupDisplay'
import Tooltip from '~/components/tooltip'
import Badge from '~/components/badge'
import Button from '~/components/button'
import FormInput from '~/components/formInput'
import FormSelect from '~/components/formSelect'
import FormSlider from '~/components/formSlider'
import FormToggle from '~/components/formToggle'
import FormDate from '~/components/formDate'

type MenuItem = {
  id: string
  name: string
  fileId: string
  rating?: {
    value: string
    review: string
  }
  basePrice: number
  realPrice: number
}

type SortOptionItem = {
  value: string
  label: string
}

const menus: MenuItem[] = [
  {
    id: 'uuid-1',
    fileId: 'uuid-1',
    name: 'Nasi Goreng Spesial Jawa Selatan',
    rating: {
      value: '4.8',
      review: '2.2K'
    },
    basePrice: 25000,
    realPrice: 20000
  },
  {
    id: 'uuid-2',
    fileId: 'uuid-2',
    name: 'Mie Goreng Jawa',
    basePrice: 18000,
    realPrice: 15000
  },
  {
    id: 'uuid-3',
    fileId: 'uuid-3',
    name: 'Ayam Bakar Madu',
    basePrice: 30000,
    realPrice: 30000
  },
  {
    id: 'uuid-4',
    fileId: 'uuid-4',
    name: 'Soto Ayam',
    basePrice: 20000,
    realPrice: 17000
  },
  {
    id: 'uuid-5',
    fileId: 'uuid-5',
    name: 'Es Teh Manis',
    basePrice: 8000,
    realPrice: 8000
  }
]

const categoryList: string[] = ['Makanan', 'Minuman', 'Desert', 'bakery', 'Snack']

const sortOptions: SortOptionItem[] = [
  { value: 'name-asc', label: 'Nama menu A-Z' },
  { value: 'name-desc', label: 'Nama menu Z-A' },
  { value: 'realPrice-asc', label: 'Harga Rendah ke Tinggi' },
  { value: 'realPrice-desc', label: 'Harga Tinggi ke Rendah' },
  { value: 'createdAt-desc', label: 'Tanggal Favorite Terbaru' },
  { value: 'createdAt-asc', label: 'Tanggal Favorite Terlama' },
]

const PavoritePage = () => {
  const navigate = useNavigate()

  const [openFilter, setOpenFilter] = useState<boolean>(false)
  const [layout, setLayout] = useState<'grid' | 'vertical'>('grid')

  const contentRef = useRef<HTMLDivElement>(null)

  const scrollToTop = () => {
    contentRef.current?.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    })
  }

  const form = useForm<TFavoriteFilterSchema>({
    mode: 'onChange',
    resolver: zodResolver(favoriteFilterSchema),
    defaultValues: {
      page: 1,
      limit: 10,
      search: '',
      startPrice: 0,
      endPrice: 0,
      hasDiscount: false,
      categories: [],
      favoriteDate: [],
      sort: undefined
    }
  })

  // const formPage = form.watch('page')
  // const formLimit = form.watch('limit')
  const formSearch = form.watch('search')
  const formHasDiscount = form.watch('hasDiscount')
  const formStartPrice = form.watch('startPrice')
  const formEndPrice = form.watch('endPrice')
  const formCategories = form.watch('categories')
  const formFavoriteDate = form.watch('favoriteDate')
  const formSort = form.watch('sort')

  const checkCategory = (value: string) => formCategories.includes(value)
  const checkFavoriteDate = useMemo(() => {
    const [start, end] = formFavoriteDate ?? []
    if (!start || !end) return false
    return true
  }, [formFavoriteDate])

  const getSortOption = (value: string) => {
    const item = sortOptions.find((item: SortOptionItem) => item.value === value)
    if (item) return item.label
    return ''
  }

  const showResultFilter = useMemo(() => {
    let show = false
    if (formSearch && formSearch !== '') show = true
    if (formHasDiscount === true) show = true
    if (formStartPrice && Number(formStartPrice) > 0) show = true
    if (formEndPrice && Number(formEndPrice) > 0) show = true
    if (checkFavoriteDate === true) show = true
    if (formCategories && formCategories.length > 0) show = true
    if (formSort && formSort !== '') show = true
    return show
  }, [formSearch, formHasDiscount, formStartPrice, formEndPrice, formCategories, checkFavoriteDate, formSort])

  const onFilter = () => {
    const data = form.getValues()
    console.log('data ', data)
    setOpenFilter(false)
    scrollToTop()
  }

  const onReset = () => {
    setOpenFilter(false)
    form.reset()
    scrollToTop()
  }

  const onSelectCategory = (value: string) => {
    const isSelected = formCategories.includes(value)

    const updatedCategories = isSelected
      ? formCategories.filter((item) => item !== value)
      : [...formCategories, value]

    form.setValue('categories', updatedCategories, {
      shouldDirty: true,
      shouldValidate: true
    })
  }

  const clearSingleFilter = (value: string) => {
    if (value === 'search') {
      form.setValue('search', '')
    }
    if (value === 'hasDiscount') {
      form.setValue('hasDiscount', false)
    }
    if (value === 'startPrice') {
      form.setValue('startPrice', 0)
      form.setValue('endPrice', 0)
    }
    if (value === 'endPrice') {
      form.setValue('endPrice', 0)
    }
    if (value?.includes('category')) {
      const [_cat, val] = value.split('-')
      onSelectCategory(val)
    }
    if (value === 'favoriteDate') {
      form.setValue('favoriteDate', [undefined, undefined])
    }
    if (value === 'sort') {
      form.setValue('sort', undefined)
    }

    setTimeout(() => onFilter(), 300)
  }

  const renderFilter = () => {
    return (
      <div className="w-full flex flex-row px-3 md:px-5 gap-3 md:gap-5">
        <Accordion title="Filter Favorite" open={openFilter} onOpenChange={() => setOpenFilter(!openFilter)}>
          <FormProvider {...form}>
            <form
              onSubmit={form.handleSubmit(onFilter)}
              className="w-full flex flex-col gap-3 md:gap-5"
            >
              <div className="w-full flex flex-row gap-5 justify-center items-end">
                <div className="w-full">
                  <FormInput name="search" label="Search" placeholder="Cari nama menu..." />
                </div>
                <div className="w-fit whitespace-nowrap">
                  <FormToggle name="hasDiscount" label="Sedang discount" />
                </div>
              </div>

              <div className="w-full flex flex-col gap-1">
                <span>Range Harga</span>
                <div className="w-full flex flex-row gap-1">
                  <div className="w-full">
                    <FormSlider
                      name="startPrice"
                      label="Min"
                      min={0}
                      max={100000}
                      step={1000}
                      badge={'Rp'}
                      formatValue={(value) => formatNumber(value)}
                      onChange={(value: number) => {
                        if (value >= Number(formEndPrice)) {
                          form.setValue('endPrice', value)
                        }
                      }}
                    />
                  </div>

                  <div className="w-full">
                    <FormSlider
                      name="endPrice"
                      label="Max"
                      min={0}
                      max={100000}
                      step={1000}
                      badge={'Rp'}
                      formatValue={(value) => formatNumber(value)}
                      onChange={(value: number) => {
                        if (value <= Number(formStartPrice)) {
                          form.setValue('startPrice', value)
                        }
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="w-full flex flex-col gap-1">
                <span>Kategori Menu</span>
                <div className="w-full flex flex-wrap gap-3">
                  {categoryList?.map((item, index) => (
                    <Badge
                      key={`category-${index}`}
                      className="cursor-pointer"
                      variant={checkCategory(item) ? 'success' : 'default'}
                      onClick={() => onSelectCategory(item)}
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="w-full flex flex-col gap-1">
                <FormDate name="favoriteDate" label="Tanggal Favorite" placeholder="yyyy-mm-dd - yyyy-mm-dd" maxDate={new Date} selectsRange />
              </div>

              <div className="w-full">
                <FormSelect
                  name="sort"
                  label="Urut Berdasarkan"
                  optionPosition="top"
                  clearable
                  options={sortOptions}
                />
              </div>

              <hr className="border-theme-border" />

              <div className="w-full flex flex-row gap-3 md:gap-5 justify-end">
                <Button type="reset" label="Reset" variant="reset" onClick={onReset} />
                <Button type="submit" label="Filter" />
              </div>
            </form>
          </FormProvider>
        </Accordion>

        <Tooltip label={layout === 'grid' ? 'Grid' : 'List'} placement="top">
          <div
            className="bg-theme-surface h-fit min-h-12 min-w-14 text-main flex items-center justify-center rounded-xl border border-theme-border cursor-pointer"
            onClick={() => {
              const nextLayout: 'grid' | 'vertical' = layout === 'grid' ? 'vertical' : 'grid'
              setLayout(nextLayout)
            }}
          >
            {layout === 'grid' && <CiGrid32 className="text-xl" />}
            {layout === 'vertical' && <CiCircleList className="text-xl" />}
          </div>
        </Tooltip>
      </div>
    )
  }

  const renderNull = () => {
    return (
      <div className="w-full flex-1 min-h-64 flex flex-col items-center justify-center text-center gap-4 rounded-2xl border border-dashed border-theme-border bg-theme-surface px-6 py-12">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-theme-accent-soft text-theme-accent">
          <CiHeart className="text-3xl" />
        </div>

        <div className="flex flex-col gap-1 max-w-sm">
          <h3 className="text-base md:text-lg font-semibold text-theme-text">
            Belum ada menu favorit
          </h3>
          <p className="text-sm text-theme-text-muted">
            Yuk tandai menu yang kamu sukai agar mudah ditemukan kembali di sini.
          </p>
        </div>

        {showResultFilter ? (
          <Button type="button" label="Reset Filter" variant="reset" onClick={onReset} />
        ) : (
          <Button
            type="button"
            label="Lihat Semua Menu"
            onClick={() => navigate('/all-menus')}
          />
        )}
      </div>
    )
  }

  return (
    <div className="w-full h-dvh flex flex-col gap-3 md:gap-5 pb-16">
      <PublicHeader title="Favorite" subtitle="Daftar menu yang adna sukai" hideBack />

      {menus.length > 0 && renderFilter()}

      {showResultFilter && (
        <div className="w-full px-3 md:px-5 flex flex-wrap items-center gap-1.5">
          <span>Result:</span>
          {formSearch && (
            <Badge className="cursor-pointer" onClick={() => clearSingleFilter('search')}>
              Search: {formSearch} X
            </Badge>
          )}
          {formHasDiscount && (
            <Badge className="cursor-pointer" onClick={() => clearSingleFilter('hasDiscount')}>
              Has Discount X
            </Badge>
          )}
          {Number(formStartPrice) > 0 && (
            <Badge className="cursor-pointer" onClick={() => clearSingleFilter('startPrice')}>
              Min Price: Rp{formatNumber(formStartPrice)} X
            </Badge>
          )}
          {Number(formEndPrice) > 0 && (
            <Badge className="cursor-pointer" onClick={() => clearSingleFilter('endPrice')}>
              Max Price: Rp{formatNumber(formEndPrice)} X
            </Badge>
          )}
          {formCategories.length > 0 &&
            formCategories.map((item, index) => (
              <Badge
                className="cursor-pointer"
                key={`categories-selected-${index}`}
                onClick={() => clearSingleFilter(`category-${item}`)}
              >
                Category: {item} X
              </Badge>
            ))}
          {checkFavoriteDate && formFavoriteDate && formFavoriteDate?.length > 0 && <Badge className="cursor-pointer" onClick={() => clearSingleFilter('favoriteDate')}>Date: {formFavoriteDate?.join(' - ')} X</Badge>}
          {formSort && (
            <Badge className="cursor-pointer" onClick={() => clearSingleFilter('sort')}>
              Sort: {getSortOption(formSort)} X
            </Badge>
          )}
        </div>
      )}

      <div
        className="w-full flex-1 min-h-0 flex flex-col gap-16 overflow-y-auto thin-scrollbar px-3 md:px-5 pb-3 md:pb-5"
        ref={contentRef}
      >
        {menus.length > 0 ? (
          <MenuGroupDisplay title="" layout={layout} menus={menus} isLoading={false} />
        ) : renderNull()}
      </div>
    </div>
  )
}

export default PavoritePage