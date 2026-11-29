import { useState } from 'react';
import {
  Coffee,
  Droplets,
  CupSoda,
  UtensilsCrossed,
  Car,
  Bike,
  Wifi,
  ShoppingBag,
  Users,
  Shirt,
  Sparkles,
  Home,
} from 'lucide-react';
import ScrollReveal from '../animations/ScrollReveal';
import ClipReveal from '../animations/ClipReveal';
import StaggerChildren, { StaggerItem } from '../animations/StaggerChildren';
import MaskedHeading from '../motion/MaskedHeading';
import LoadingImage from '../ui/LoadingImage';

const washroomPhotos = [
  { src: '/images/optimized/thumbs/fasilitastoilet.webp', label: 'Area Vanity Marmer' },
  { src: '/images/optimized/thumbs/showerroom.webp', label: 'Hot Shower Room' },
  { src: '/images/optimized/thumbs/tempatsantaiditoilet.webp', label: 'Ruang Ganti Ber-AC' },
  { src: '/images/optimized/thumbs/tempatuntuk.webp', label: 'Cermin Backlit & Hair Dryer' },
];

const verifiedAmenities = [
  { icon: Coffee, name: 'Café & Resto', desc: 'Tempat duduk santai untuk pesan minuman dan camilan sebelum atau usai sesi.' },
  { icon: UtensilsCrossed, name: 'Makanan Ringan', desc: 'Tersedia pilihan snack praktis langsung di area café venue.' },
  { icon: CupSoda, name: 'Minuman Dingin', desc: 'Air mineral, minuman isotonik, dan pilihan minuman dingin di kulkas café.' },
  { icon: Droplets, name: 'Hot Shower', desc: 'Kamar bilas dengan air hangat dan perlengkapan mandi yang terawat.' },
  { icon: Shirt, name: 'Ruang Ganti Ber-AC', desc: 'Ruang ganti sejuk berlapis panel kayu dengan bangku empuk.' },
  { icon: Sparkles, name: 'Toilet & Vanity Marmer', desc: 'Toilet bersih dengan countertop marmer, cermin LED, dan hair dryer.' },
  { icon: Users, name: 'Tribun & Lounge', desc: 'Tribun bertingkat dengan meja kecil, stop kontak, serta dek duduk kayu.' },
  { icon: ShoppingBag, name: 'Sports Shop', desc: 'Meja resepsionis membantu kebutuhan perlengkapan padel di lokasi.' },
  { icon: Home, name: 'Musholla', desc: 'Ruang ibadah bersih dan tenang di dalam area venue.' },
  { icon: Car, name: 'Parkir Mobil', desc: 'Area parkir mobil lapang di kawasan Blue Sky Industrial Estate.' },
  { icon: Bike, name: 'Parkir Motor', desc: 'Area parkir motor dekat pintu masuk yang mudah diakses.' },
  { icon: Wifi, name: 'Wi-Fi', desc: 'Akses internet tersedia untuk pemain dan pengunjung di seluruh venue.' },
];

export default function FacilitiesSection() {
  const [washroomIdx, setWashroomIdx] = useState(0);
  const [outdoorTab, setOutdoorTab] = useState('musholla');

  const activeWashroom = washroomPhotos[washroomIdx];

  return (
    <section
      id="facilities"
      className="relative bg-ivory-100 py-24 text-ink sm:py-32 lg:py-36"
    >
      <div className="container-court">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-court-600">Fasilitas &amp; Amenitas</p>
            <MaskedHeading
              as="h2"
              className="section-title mt-3 text-ink"
              lines={[{ text: 'Nyaman sebelum turun,' }, { text: 'segar setelah selesai.' }]}
            />
          </div>
          <ScrollReveal delay={0.08} className="lg:col-span-5">
            <p className="section-subtitle">
              Detail kecil menentukan apakah sebuah venue enak dikunjungi rutin. Semua fasilitas di
              bawah ini adalah kondisi asli yang bisa langsung Anda pakai di Courtline.
            </p>
          </ScrollReveal>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <ClipReveal className="lg:col-span-7">
            <article className="surface-light-interactive group flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian-900">
                <LoadingImage
                  src="/images/optimized/thumbs/tempatnonton-otherside.webp"
                  alt="Tribun penonton bertingkat Courtline dengan aksen meja hijau dan stop kontak"
                  deferUntilVisible
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-obsidian-950/80 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-50 backdrop-blur-md">
                  Tribun &amp; Area Komunal
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                    Tribun Bertingkat &amp; Lounge Kayu
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                    Duduk menonton dari tribun bertingkat dengan meja kecil dan stop kontak di
                    setiap baris, jadi ponsel Anda tetap terisi sambil menunggu giliran main. Di
                    ujung selasar ada dek lounge kayu yang tenang buat mengobrol.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-obsidian-900/10 pt-4 font-mono text-[11px] text-ink-muted">
                  <span className="rounded-full bg-ivory-200 px-3 py-1">Pandangan Langsung ke Court</span>
                  <span className="rounded-full bg-ivory-200 px-3 py-1">Stop Kontak Tiap Baris</span>
                  <span className="rounded-full bg-ivory-200 px-3 py-1">Wi-Fi Venue</span>
                </div>
              </div>
            </article>
          </ClipReveal>

          <ClipReveal delay={0.1} className="lg:col-span-5">
            <article className="surface-light-interactive flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian-900 lg:aspect-[16/13]">
                <LoadingImage
                  key={activeWashroom.src}
                  src={activeWashroom.src}
                  alt={`${activeWashroom.label} Courtline Padel Bandung`}
                  deferUntilVisible
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-obsidian-950/80 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-50 backdrop-blur-md">
                  {activeWashroom.label}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                    Hot Shower, Ruang Ganti &amp; Vanity
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    Habis main bisa langsung mandi air hangat, ganti baju di ruang ber-AC dengan
                    panel kayu, lalu rapikan rambut pakai hair dryer di area vanity marmer sebelum
                    lanjut makan atau kerja.
                  </p>
                </div>

                <div className="mt-5 border-t border-obsidian-900/10 pt-4">
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                    Pilih Foto Ruang ({washroomIdx + 1}/{washroomPhotos.length})
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {washroomPhotos.map((item, idx) => (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setWashroomIdx(idx)}
                        aria-label={`Tampilkan ${item.label}`}
                        aria-pressed={idx === washroomIdx}
                        className={`overflow-hidden rounded-lg border-2 transition-all ${
                          idx === washroomIdx
                            ? 'border-court-500 ring-2 ring-court-500/20'
                            : 'border-transparent opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt=""
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </ClipReveal>

          <ClipReveal delay={0.05} className="lg:col-span-4">
            <article className="surface-light-interactive group flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian-900">
                <LoadingImage
                  src="/images/optimized/thumbs/saranamenjualmakanan.webp"
                  alt="Area Café, makanan ringan, dan minuman dingin Courtline"
                  deferUntilVisible
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-obsidian-950/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-50 backdrop-blur-md">
                  Café &amp; Minuman
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                  Café, Snack &amp; Minuman
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Tersedia minuman dingin, air mineral, dan makanan ringan di area café agar Anda
                  tidak perlu keluar kompleks saat haus atau lapar di tengah sesi.
                </p>
              </div>
            </article>
          </ClipReveal>

          <ClipReveal delay={0.1} className="lg:col-span-4">
            <article className="surface-light-interactive group flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian-900">
                <LoadingImage
                  src="/images/optimized/thumbs/showcase-poster.webp"
                  alt="Meja resepsionis dan perlengkapan raket padel di Courtline"
                  deferUntilVisible
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-obsidian-950/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-50 backdrop-blur-md">
                  Resepsionis &amp; Sports Shop
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                  Resepsionis &amp; Sports Shop
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Staf di meja depan membantu check-in jadwal AYO, arahan lapangan, serta kebutuhan
                  perlengkapan main seperti raket dan bola di tempat.
                </p>
              </div>
            </article>
          </ClipReveal>

          <ClipReveal delay={0.15} className="lg:col-span-4">
            <article className="surface-light-interactive group flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian-900">
                <LoadingImage
                  key={outdoorTab}
                  src={
                    outdoorTab === 'musholla'
                      ? '/images/optimized/thumbs/fasilitassholat.webp'
                      : '/images/optimized/thumbs/halaman-belakang.webp'
                  }
                  alt={
                    outdoorTab === 'musholla'
                      ? 'Musholla bersih dan nyaman di dalam venue Courtline'
                      : 'Halaman belakang outdoor Courtline untuk bersantai'
                  }
                  deferUntilVisible
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute left-3 top-3 flex gap-1.5 rounded-full bg-obsidian-950/85 p-1 backdrop-blur-md">
                  <button
                    type="button"
                    aria-pressed={outdoorTab === 'musholla'}
                    onClick={() => setOutdoorTab('musholla')}
                    className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      outdoorTab === 'musholla'
                        ? 'bg-court-500 text-white'
                        : 'text-ivory-100/75 hover:text-white'
                    }`}
                  >
                    Musholla
                  </button>
                  <button
                    type="button"
                    aria-pressed={outdoorTab === 'outdoor'}
                    onClick={() => setOutdoorTab('outdoor')}
                    className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      outdoorTab === 'outdoor'
                        ? 'bg-court-500 text-white'
                        : 'text-ivory-100/75 hover:text-white'
                    }`}
                  >
                    Area Outdoor
                  </button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                  {outdoorTab === 'musholla' ? 'Musholla di Dalam Venue' : 'Teras & Halaman Belakang'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {outdoorTab === 'musholla'
                    ? 'Ruang sholat bersih dan tenang di dalam gedung sehingga Anda tetap bisa beribadah tepat waktu di sela jadwal main.'
                    : 'Teras terbuka berumput hijau dengan meja dan kursi santai untuk ambil napas dan ngobrol santai antar set.'}
                </p>
              </div>
            </article>
          </ClipReveal>
        </div>

        {/* Complete Verified Amenities Ledger */}
        <div className="mt-16 rounded-2xl border border-obsidian-900/10 bg-ivory-50 p-7 shadow-card sm:p-10">
          <div className="flex flex-col justify-between gap-3 border-b border-obsidian-900/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                Semua Amenitas yang Tersedia
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Sesuai daftar fasilitas resmi Courtline pada profil AYO Indonesia.
              </p>
            </div>
            <span className="font-mono text-xs text-court-700">12 Fasilitas Terverifikasi</span>
          </div>

          <StaggerChildren
            staggerDelay={0.035}
            className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {verifiedAmenities.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.name} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-obsidian-900/10 bg-ivory-100 text-court-600">
                    <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-ink">{item.name}</h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">{item.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </div>
    </section>
  );
}
