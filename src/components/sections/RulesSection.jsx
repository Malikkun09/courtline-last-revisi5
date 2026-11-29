import {
  Footprints,
  Clock,
  ShieldBan,
  Handshake,
  Sparkles,
  UtensilsCrossed,
  AlertTriangle,
  CigaretteOff,
  CheckCircle2,
} from 'lucide-react';
import ScrollReveal from '../animations/ScrollReveal';
import StaggerChildren, { StaggerItem } from '../animations/StaggerChildren';
import MaskedHeading from '../motion/MaskedHeading';
import LoadingImage from '../ui/LoadingImage';

const courtRules = [
  {
    number: '01',
    icon: Footprints,
    title: 'Pakai sepatu olahraga non-marking',
    desc: 'Sepatu ber-sol non-marking menjaga permukaan rumput sintetis tetap awet sekaligus memberi pijakan lebih aman saat berlari.',
  },
  {
    number: '02',
    icon: Clock,
    title: 'Bermain sesuai durasi booking',
    desc: 'Mulai dan selesaikan permainan tepat waktu agar pemain pada sesi berikutnya bisa langsung masuk lapangan.',
  },
  {
    number: '03',
    icon: ShieldBan,
    title: 'Dilarang memukul kaca secara sengaja',
    desc: 'Jaga dinding kaca panoramik lapangan dan hindari memukul atau membenturkan raket ke kaca dengan sengaja.',
  },
  {
    number: '04',
    icon: Handshake,
    title: 'Jaga sportivitas dan fairplay',
    desc: 'Saling menghormati antar pemain agar suasana pertandingan tetap sehat dan menyenangkan buat semua orang.',
  },
  {
    number: '05',
    icon: Sparkles,
    title: 'Jaga kebersihan lapangan dan sekitar',
    desc: 'Buang botol kosong, grip bekas, atau sampah ke tempat sampah yang tersedia di sisi koridor dan tribun.',
  },
  {
    number: '06',
    icon: UtensilsCrossed,
    title: 'Tidak membawa makanan ke dalam lapangan',
    desc: 'Nikmati camilan dan makanan di area café, tribun, atau lounge agar lapangan selalu bersih dan tidak licin.',
  },
];

export default function RulesSection() {
  return (
    <section id="rules" className="relative bg-ivory-200/75 py-24 text-ink sm:py-32">
      <div className="container-court">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Official 6 Court Rules */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-court-600">Etika &amp; Aturan Venue</p>
            <MaskedHeading
              as="h2"
              className="section-title mt-3 text-ink"
              lines={[{ text: 'Aturan main di Courtline.' }]}
            />
            <ScrollReveal className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
              Supaya kondisi lapangan selalu prima dan nyaman dipakai bersama, mohon ikuti enam
              aturan dasar yang juga terpasang di dalam area hall kami.
            </ScrollReveal>

            <StaggerChildren className="mt-8 grid gap-4 sm:grid-cols-2">
              {courtRules.map((rule) => {
                const Icon = rule.icon;
                return (
                  <StaggerItem key={rule.number}>
                    <div className="surface-light flex h-full flex-col p-5 transition-colors hover:border-court-500/35">
                      <div className="flex items-center justify-between">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-court-100 text-court-800">
                          <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs text-ink-subtle">{rule.number}</span>
                      </div>
                      <h3 className="mt-4 font-display text-base font-bold text-ink">
                        {rule.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                        {rule.desc}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerChildren>
          </div>

          {/* Cancellation & Smoking Policy */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            <ScrollReveal delay={0.08}>
              <div className="rounded-2xl border border-red-900/15 bg-red-50/80 p-6 shadow-card sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700">
                    <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-red-700">
                      Kebijakan Pembatalan
                    </p>
                    <h3 className="font-display text-lg font-bold text-red-950">
                      Reservasi bersifat final
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-red-900/90">
                  Booking yang sudah dikonfirmasi tidak dapat dibatalkan dan{' '}
                  <strong className="font-semibold text-red-950">tidak berlaku refund</strong>. Cek
                  kembali tanggal, jam, dan nama lapangan sebelum membayar di AYO Indonesia.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.14}>
              <div className="surface-light overflow-hidden">
                <div className="grid grid-cols-5 items-stretch">
                  <div className="col-span-2 bg-obsidian-950">
                    <LoadingImage
                      src="/images/optimized/thumbs/aturanmerokok.webp"
                      alt="Papan aturan bebas asap rokok tembakau di dalam area Courtline"
                      deferUntilVisible
                      wrapperClassName="h-full min-h-[180px] w-full"
                      skeletonClassName="on-dark"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="col-span-3 flex flex-col justify-between p-5">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                        Aturan Area Indoor
                      </p>
                      <h3 className="mt-1 font-display text-base font-bold text-ink">
                        Bebas rokok tembakau di dalam
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                        Rokok elektrik (IQOS/RELX) diperbolehkan selama tidak mengganggu pemain lain
                        dan tidak menimbulkan asap berlebih.
                      </p>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center gap-2 rounded-lg bg-court-100/80 px-2.5 py-1.5 text-[11px] font-semibold text-court-900">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>E-Cigarette diperbolehkan</span>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-red-100/80 px-2.5 py-1.5 text-[11px] font-semibold text-red-900">
                        <CigaretteOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Tanpa rokok tembakau indoor</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
