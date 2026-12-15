import PublicHeader from '~/components/header/public'

const MenusPage = () => {
  return (
    <div className="w-full flex flex-col gap-3 md:gap-5">
      <PublicHeader title="Daftar Menu" hideBack />

      <div className="w-full flex-1 min-h-0 flex flex-col gap-3 md:gap-5 overflow-y-auto no-scrollbar pb-10"></div>
    </div>
  )
}

export default MenusPage