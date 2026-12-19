import {
  MdTableRestaurant,
  MdSend,
  MdDoneAll,
  MdReceiptLong
} from 'react-icons/md'
import { IoAdd, IoCheckmark } from 'react-icons/io5'

import PublicHeader from '~/components/header/public'

const ChatRoomPage = () => {
  return (
    <div className="w-full h-dvh flex flex-col gap-3 md:gap-5">
      <PublicHeader
        title="Meja A-01"
        icon={<MdTableRestaurant className="text-xl" />}
        subtitle={(
          <>
            <MdReceiptLong className="text-xs shrink-0" />
            INV-20261219-0012
          </>
        )}
      />

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 py-4 flex flex-col gap-3">
        <div className="flex justify-center my-1">
          <span className="px-3 py-1 rounded-full bg-theme-secondary text-[11px] font-medium text-theme-text-muted">
            Hari Ini
          </span>
        </div>

        {/* 1. Kasir */}
        <div className="flex items-end gap-2 max-w-[85%] self-start">
          <div className="w-7 h-7 rounded-full bg-sky-100 text-sky-700 text-[10px] font-bold flex items-center justify-center shrink-0">
            KS
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 ml-1">
              <span className="text-[11px] font-semibold text-theme-text">Rina</span>
              <span className="px-1.5 py-0.5 rounded bg-sky-100 text-sky-700 text-[9px] font-bold uppercase tracking-wide">
                Kasir
              </span>
            </div>
            <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-theme-surface border border-theme-border text-theme-text shadow-xs">
              <p className="text-sm leading-relaxed">
                Halo Kak! Pesanan dengan invoice INV-20261219-0012 sudah kami terima ya.
              </p>
              <div className="flex justify-end mt-1">
                <span className="text-[10px] text-theme-text-muted">12:04</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Pelanggan */}
        <div className="flex items-end justify-end gap-2 max-w-[85%] self-end">
          <div className="px-3.5 py-2.5 rounded-2xl rounded-br-sm bg-theme-accent text-theme-on-accent shadow-xs">
            <p className="text-sm leading-relaxed">
              Halo, untuk Nasi Goreng Spesialnya tolong jangan terlalu pedas ya.
            </p>
            <div className="flex items-center justify-end gap-1 mt-1 opacity-80">
              <span className="text-[10px]">12:05</span>
              <MdDoneAll className="text-xs" />
            </div>
          </div>
        </div>

        {/* 3. Koki */}
        <div className="flex items-end gap-2 max-w-[85%] self-start">
          <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 text-[10px] font-bold flex items-center justify-center shrink-0">
            KK
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 ml-1">
              <span className="text-[11px] font-semibold text-theme-text">Budi</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 text-[9px] font-bold uppercase tracking-wide">
                Koki
              </span>
            </div>
            <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-theme-surface border border-theme-border text-theme-text shadow-xs">
              <p className="text-sm leading-relaxed">
                Siap Kak, sudah kami catat tidak pedas. Sedang dimasak sekarang, estimasi sekitar 10 menit.
              </p>
              <div className="flex justify-end mt-1">
                <span className="text-[10px] text-theme-text-muted">12:06</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Waiter */}
        <div className="flex items-end gap-2 max-w-[85%] self-start">
          <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold flex items-center justify-center shrink-0">
            WT
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 ml-1">
              <span className="text-[11px] font-semibold text-theme-text">Andi</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[9px] font-bold uppercase tracking-wide">
                Waiter
              </span>
            </div>
            <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-theme-surface border border-theme-border text-theme-text shadow-xs">
              <p className="text-sm leading-relaxed">
                Es Teh Manisnya saya antar duluan ke Meja A-01 ya Kak.
              </p>
              <div className="flex justify-end mt-1">
                <span className="text-[10px] text-theme-text-muted">12:07</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Pelanggan */}
        <div className="flex items-end justify-end gap-2 max-w-[85%] self-end">
          <div className="px-3.5 py-2.5 rounded-2xl rounded-br-sm bg-theme-accent text-theme-on-accent shadow-xs">
            <p className="text-sm leading-relaxed">
              Oke, terima kasih banyak semua! Oh iya, boleh sekalian minta tisu tambahan sama sendok 1 lagi?
            </p>
            <div className="flex items-center justify-end gap-1 mt-1 opacity-80">
              <span className="text-[10px]">12:08</span>
              <MdDoneAll className="text-xs" />
            </div>
          </div>
        </div>

        {/* 6. Waiter */}
        <div className="flex items-end gap-2 max-w-[85%] self-start">
          <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold flex items-center justify-center shrink-0">
            WT
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 ml-1">
              <span className="text-[11px] font-semibold text-theme-text">Andi</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[9px] font-bold uppercase tracking-wide">
                Waiter
              </span>
            </div>
            <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-theme-surface border border-theme-border text-theme-text shadow-xs">
              <p className="text-sm leading-relaxed">
                Siap Kak, tisu dan sendok tambahannya saya bawa sekalian ya.
              </p>
              <div className="flex justify-end mt-1">
                <span className="text-[10px] text-theme-text-muted">12:09</span>
              </div>
            </div>
          </div>
        </div>

        {/* 7. Pelanggan */}
        <div className="flex items-end justify-end gap-2 max-w-[85%] self-end">
          <div className="px-3.5 py-2.5 rounded-2xl rounded-br-sm bg-theme-accent text-theme-on-accent shadow-xs">
            <p className="text-sm leading-relaxed">
              Sama mau tanya, Ayam Bakar Madu yang saya pesan masih ada kan?
            </p>
            <div className="flex items-center justify-end gap-1 mt-1 opacity-80">
              <span className="text-[10px]">12:10</span>
              <MdDoneAll className="text-xs" />
            </div>
          </div>
        </div>

        {/* 8. Koki */}
        <div className="flex items-end gap-2 max-w-[85%] self-start">
          <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 text-[10px] font-bold flex items-center justify-center shrink-0">
            KK
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 ml-1">
              <span className="text-[11px] font-semibold text-theme-text">Budi</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 text-[9px] font-bold uppercase tracking-wide">
                Koki
              </span>
            </div>
            <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-theme-surface border border-theme-border text-theme-text shadow-xs">
              <p className="text-sm leading-relaxed">
                Masih ada Kak, baru masuk proses bakar juga. Nanti disajikan bareng dengan Nasi Goreng Spesialnya.
              </p>
              <div className="flex justify-end mt-1">
                <span className="text-[10px] text-theme-text-muted">12:11</span>
              </div>
            </div>
          </div>
        </div>

        {/* 9. Pelanggan */}
        <div className="flex items-end justify-end gap-2 max-w-[85%] self-end">
          <div className="px-3.5 py-2.5 rounded-2xl rounded-br-sm bg-theme-accent text-theme-on-accent shadow-xs">
            <p className="text-sm leading-relaxed">
              Kalau mau nambah 1 Es Kopi Susu lagi bisa langsung lewat aplikasi atau di sini?
            </p>
            <div className="flex items-center justify-end gap-1 mt-1 opacity-80">
              <span className="text-[10px]">12:12</span>
              <MdDoneAll className="text-xs" />
            </div>
          </div>
        </div>

        {/* 10. Kasir */}
        <div className="flex items-end gap-2 max-w-[85%] self-start">
          <div className="w-7 h-7 rounded-full bg-sky-100 text-sky-700 text-[10px] font-bold flex items-center justify-center shrink-0">
            KS
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 ml-1">
              <span className="text-[11px] font-semibold text-theme-text">Rina</span>
              <span className="px-1.5 py-0.5 rounded bg-sky-100 text-sky-700 text-[9px] font-bold uppercase tracking-wide">
                Kasir
              </span>
            </div>
            <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-theme-surface border border-theme-border text-theme-text shadow-xs">
              <p className="text-sm leading-relaxed">
                Langsung tambah dari halaman Menu saja ya Kak, nanti otomatis masuk ke transaksi Meja A-01.
              </p>
              <div className="flex justify-end mt-1">
                <span className="text-[10px] text-theme-text-muted">12:13</span>
              </div>
            </div>
          </div>
        </div>

        {/* 11. Barista */}
        <div className="flex items-end gap-2 max-w-[85%] self-start">
          <div className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 text-[10px] font-bold flex items-center justify-center shrink-0">
            BR
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 ml-1">
              <span className="text-[11px] font-semibold text-theme-text">Dina</span>
              <span className="px-1.5 py-0.5 rounded bg-purple-100 text-purple-700 text-[9px] font-bold uppercase tracking-wide">
                Barista
              </span>
            </div>
            <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-theme-surface border border-theme-border text-theme-text shadow-xs">
              <p className="text-sm leading-relaxed">
                Es Kopi Susunya mau less sugar atau normal sugar Kak? Nanti langsung saya buatkan begitu masuk.
              </p>
              <div className="flex justify-end mt-1">
                <span className="text-[10px] text-theme-text-muted">12:14</span>
              </div>
            </div>
          </div>
        </div>

        {/* 12. Pelanggan (Centang 1) */}
        <div className="flex items-end justify-end gap-2 max-w-[85%] self-end">
          <div className="px-3.5 py-2.5 rounded-2xl rounded-br-sm bg-theme-accent text-theme-on-accent shadow-xs">
            <p className="text-sm leading-relaxed">
              Less sugar aja ya, ini saya checkout dulu. Terima kasih!
            </p>
            <div className="flex items-center justify-end gap-1 mt-1 opacity-80">
              <span className="text-[10px]">12:15</span>
              <IoCheckmark className="text-xs" />
            </div>
          </div>
        </div>
      </div>

      {/* Input Bar */}
      <div className="shrink-0 px-3 py-2.5 bg-theme-surface border-t border-theme-border pb-24">
        <div className="flex items-end gap-2">
          <button
            type="button"
            className="shrink-0 w-10 h-10 rounded-full bg-theme-secondary hover:bg-theme-accent-soft text-theme-text-muted hover:text-theme-accent flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Lampiran"
          >
            <IoAdd className="text-xl" />
          </button>

          <div className="flex-1 min-w-0 rounded-2xl border border-theme-border bg-theme-bg focus-within:border-theme-accent transition-colors px-3.5 py-2">
            <input
              type="text"
              placeholder="Tulis pesan..."
              className="w-full bg-transparent text-sm text-theme-text placeholder:text-theme-text-muted outline-none"
            />
          </div>

          <button
            type="button"
            className="shrink-0 w-10 h-10 rounded-full bg-theme-accent text-theme-on-accent hover:opacity-90 flex items-center justify-center transition-opacity cursor-pointer shadow-xs"
            aria-label="Kirim pesan"
          >
            <MdSend className="text-lg ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatRoomPage