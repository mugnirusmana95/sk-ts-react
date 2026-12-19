import PublicHeader from '~/components/header/public'
import Banner from '~/components/banner'
import MenuGroupDisplay from '~/components/menuGroupDisplay'

type MenuItem = {
  id: string
  name: string
  fileId: string
  rating?: {
    value: string,
    review: string
  },
  basePrice: number
  realPrice: number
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

const dummyBanners = [
  { id: 'banner-1', actionRoute: '/menus', fileId: 'file-1' },
  { id: 'banner-2', actionRoute: '/favorite', fileId: 'file-2' },
  { id: 'banner-3', actionRoute: '', fileId: 'file-3' }
]

const MenusPage = () => {
  return (
    <div className="w-full h-dvh flex flex-col gap-3 md:gap-5 pb-16">
      <PublicHeader
        title="Menu Pilihan"
        subtitle={(
          <>
            Daftar Menu Pilihan
          </>
        )}
        hideBack
      />

      <div className="w-full flex-1 min-h-0 flex flex-col gap-16 overflow-y-auto no-scrollbar px-3 md:px-5 pb-3 md:pb-5">
        <Banner banners={dummyBanners} autoPlayInterval={3000} />

        <MenuGroupDisplay title="Tampilan Horizontal" subtitle="Subtitle Tampilan Horizontal" layout="horizontal" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Vertical" subtitle="Subtitle Tampilan Vertical" layout="vertical" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Grid" subtitle="Subtitle Tampilan Grid" layout="grid" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Two Rows" subtitle="Subtitle Tampilan Two Row" layout="twoRows" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Featured" subtitle="Subtitle Tampilan Featured" layout="featured" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Hero" subtitle="Subtitle Tampilan Hero" layout="hero" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Compact" subtitle="Subtitle Tampilan Compact" layout="compact" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Ranking" subtitle="Subtitle Tampilan Ranking" layout="ranking" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Spotlight" subtitle="Subtitle Tampilan Spotlight" layout="spotlight" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Numbered List" subtitle="Subtitle Tampilan Numbered List" layout="numberedList" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Pills" subtitle="Subtitle Tampilan Pills" layout="pills" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Editorial Grid" subtitle="Subtitle Tampilan Editorial Grid" layout="editorialGrid" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Editorial Scroll" subtitle="Subtitle Tampilan Editorial Scroll" layout="editorialScroll" menus={menus} isLoading={false} />
        <MenuGroupDisplay title="Tampilan Menu Book" subtitle="Subtitle Tampilan Menu Book" layout="menuBook" menus={menus} isLoading={false} />
      </div>
    </div>
  )
}

export default MenusPage