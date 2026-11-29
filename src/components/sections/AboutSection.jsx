import { ArrowRight, ShieldCheck, Sparkles, Users, MapPin } from 'lucide-react';
import ScrollReveal from '../animations/ScrollReveal';
import ClipReveal from '../animations/ClipReveal';
import StaggerChildren, { StaggerItem } from '../animations/StaggerChildren';
import MaskedHeading from '../motion/MaskedHeading';
import MagneticButton from '../motion/MagneticButton';
import CourtBlueprintSvg from '../motion/CourtBlueprintSvg';
import LoadingImage from '../ui/LoadingImage';
import BookingLink from '../ui/BookingLink';

const venueHighlights = [
  {
    icon: ShieldCheck,
    title: 'Dua lapangan panoramik IPF',
    desc: 'Vibora dan Bandeja memakai kaca panoramik tanpa pilar sudut, pencahayaan indoor merata, dan permukaan rumput sintetis terawat.',
  },
  {
    icon: Sparkles,
    title: 'Ruang ganti & bilas terawat',
    desc: 'Tersedia hot shower, ruang ganti ber-AC, meja marmer, cermin backlit, dan hair dryer supaya Anda bisa langsung lanjut beraktivitas.',
  },
  {
    icon: Users,
    title: 'Tribun nyaman buat nongkrong',
    desc: 'Tribun bertingkat punya meja kecil dan stop kontak di tiap baris, berdampingan dengan dek kayu, café, dan teras belakang.',
  },
  {
    icon: MapPin,
    title: 'Parkir lega di Cimahi Selatan',
    desc: 'Berada di kawasan Blue Sky Industrial Estate, Jl. Nanjung No. 2, dengan lahan parkir mobil dan motor yang lapang.',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-ivory-100 py-24 text-ink sm:py-32 lg:py-36"
    >
      <div className="container-court">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative & Architectural SVG Blueprint Column */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-court-600">Tentang Courtline</p>

            <MaskedHeading
              as="h2"
              className="section-title mt-3 text-ink"
              lines={[
                { text: 'Venue padel indoor' },
                { text: 'yang enak buat main' },
                { text: 'sekaligus kumpul.' },
              ]}
            />

            <ScrollReveal className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              <p>
                Courtline berdiri di Cimahi Selatan untuk pemain padel area Bandung Raya dan Cimahi
                yang mencari lapangan rapi, terang, dan nyaman dipakai pagi sampai tengah malam.
              </p>
              <p>
                Kami membangun ruang ini bukan sekadar tempat sewa per jam. Setelah selesai satu set,
                Anda bisa duduk di tribun sambil isi daya ponsel, pesan minuman dingin di café, atau
                mandi air hangat sebelum pulang.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="mt-8">
              <CourtBlueprintSvg />
            </ScrollReveal>

            <ScrollReveal delay={0.14} className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton>
                <BookingLink source="about_section" className="btn-dark">
                  <span>Cek Jadwal di AYO</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </BookingLink>
              </MagneticButton>
              <a href="#facilities" className="btn-outline-dark">
                <span>Lihat Fasilitas</span>
              </a>
            </ScrollReveal>
          </div>

          {/* Genuine Venue Photography Composition */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 sm:gap-5">
              <div className="col-span-12">
                <ClipReveal>
                  <figure className="group relative overflow-hidden rounded-2xl border border-obsidian-900/10 bg-obsidian-900 shadow-elevated">
                    <LoadingImage
                      src="/images/optimized/thumbs/courtline.webp"
                      alt="Signage resmi Courtline Padel Bandung di hall utama Cimahi Selatan"
                      deferUntilVisible
                      wrapperClassName="aspect-[16/10] w-full"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <figcaption className="flex items-center justify-between border-t border-white/10 bg-obsidian-900 px-5 py-3 font-mono text-[11px] text-ivory-100/80">
                      <span>Hall Utama Courtline</span>
                      <span className="text-court-400">Jl. Nanjung No. 2, Cimahi</span>
                    </figcaption>
                  </figure>
                </ClipReveal>
              </div>

              <div className="col-span-7">
                <ClipReveal delay={0.08}>
                  <div className="group overflow-hidden rounded-2xl border border-obsidian-900/10 shadow-card">
                    <LoadingImage
                      src="/images/optimized/thumbs/indoor-padel-court-facility.webp"
                      alt="Suasana lapangan padel panoramik indoor dan tribun penonton Courtline"
                      deferUntilVisible
                      wrapperClassName="aspect-[4/3] w-full"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                </ClipReveal>
              </div>

              <div className="col-span-5">
                <ClipReveal delay={0.14}>
                  <div className="group overflow-hidden rounded-2xl border border-obsidian-900/10 shadow-card">
                    <LoadingImage
                      src="/images/optimized/thumbs/tempatnonton.webp"
                      alt="Area duduk panel kayu slatted di Courtline"
                      deferUntilVisible
                      wrapperClassName="aspect-[4/3] w-full"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                </ClipReveal>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Unnumbered Highlight Strip (non-sequential features stay unnumbered) */}
        <div className="mt-20 border-t border-obsidian-900/10 pt-12 lg:mt-24">
          <StaggerChildren className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-obsidian-900/10">
            {venueHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <StaggerItem
                  key={item.title}
                  className={idx === 0 ? 'lg:pr-8' : idx === 3 ? 'lg:pl-8' : 'lg:px-8'}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-obsidian-900/10 bg-ivory-50 text-court-600 shadow-card">
                    <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </div>
    </section>
  );
}
