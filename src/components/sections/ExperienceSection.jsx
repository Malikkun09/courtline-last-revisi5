import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from '../animations/ScrollReveal';
import StaggerChildren, { StaggerItem } from '../animations/StaggerChildren';
import MaskedHeading from '../motion/MaskedHeading';
import MagneticButton from '../motion/MagneticButton';
import LoadingVideo from '../ui/LoadingVideo';
import BookingLink from '../ui/BookingLink';
import { useSafeAutoplayVideo } from '../../hooks/useSafeAutoplayVideo';

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    step: '01',
    phase: 'Tiba & Check-in',
    title: 'Parkir lega, langsung siap main',
    desc: 'Parkir mobil atau motor tanpa sempit, konfirmasi booking AYO di resepsionis, lalu siapkan raket dan sepatu non-marking Anda.',
  },
  {
    step: '02',
    phase: 'Di Dalam Lapangan',
    title: 'Rally seru tanpa kepanasan',
    desc: 'Main di ruang indoor ber-atap tinggi dengan dinding kaca panoramik. Mau sparring ketat atau baru pertama coba padel, ritmenya sama-sama enak.',
  },
  {
    step: '03',
    phase: 'Bilas & Ganti',
    title: 'Pulih dengan air hangat',
    desc: 'Setelah sesi selesai, mandi di hot shower room, ganti pakaian di ruang ber-AC, dan rapikan diri di meja vanity lengkap dengan hair dryer.',
  },
  {
    step: '04',
    phase: 'Setelah Match',
    title: 'Nongkrong & perluas teman main',
    desc: 'Ambil minuman dingin dari café, tonton sesi berikutnya dari tribun bertingkat atau teras belakang, dan kenalan dengan pemain Bandung–Cimahi lain.',
  },
];

export default function ExperienceSection() {
  const videoRef = useRef(null);
  const wrapRef = useRef(null);
  const videoParallaxRef = useRef(null);
  const [inView, setInView] = useState(false);

  useSafeAutoplayVideo(videoRef, { enabled: inView, loop: true });

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Controlled GSAP scrubbed parallax on cinematic showcase video
  useEffect(() => {
    const wrap = wrapRef.current;
    const layer = videoParallaxRef.current;
    if (!wrap || !layer) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        layer,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        },
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative overflow-hidden bg-obsidian-950 text-ivory-50">
      {/* Full-bleed Cinematic Motion Stage */}
      <div ref={wrapRef} className="relative min-h-[450px] w-full overflow-hidden sm:min-h-[540px]">
        <div
          ref={videoParallaxRef}
          className="pointer-events-none absolute -inset-y-12 inset-x-0"
          aria-hidden="true"
        >
          <LoadingVideo
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            poster="/images/optimized/full/indoor-padel-court-facility.webp"
            wrapperClassName="h-full w-full"
            className="h-full w-full object-cover"
            shimmerDuration={1.6}
          >
            <source src="/videos/foto-per-foto.mp4" type="video/mp4" />
          </LoadingVideo>
        </div>

        <div
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-obsidian-950 via-obsidian-950/60 to-obsidian-950/60"
          aria-hidden="true"
        />

        <div className="container-court relative z-20 flex min-h-[450px] flex-col justify-end pb-14 pt-24 sm:min-h-[540px] sm:pb-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-court-400">Suasana Courtline</p>
            <MaskedHeading
              as="h2"
              className="section-title mt-3 text-ivory-50"
              lines={[
                { text: 'Datang untuk main,' },
                {
                  text: 'betah buat nongkrong.',
                  className: 'font-serif font-normal italic tracking-normal text-court-400',
                },
              ]}
            />
            <ScrollReveal className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-100/85 sm:text-lg">
              Di Courtline, sesi padel jarang langsung bubar saat poin terakhir selesai. Tribun yang
              nyaman, minuman dingin dari café, dan ruang bilas bersih bikin orang santai
              menghabiskan waktu bareng teman satu tim.
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* 4-Stage Matchday Sequence */}
      <div className="border-t border-white/10 bg-obsidian-950 py-16 sm:py-24">
        <div className="container-court">
          <StaggerChildren className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {chapters.map((chapter) => (
              <StaggerItem key={chapter.step}>
                <div className="flex h-full flex-col justify-between border-t border-white/15 pt-6 transition-colors hover:border-court-400">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
                      <span className="text-court-400">{chapter.step}</span>
                      <span className="text-ivory-100/50">{chapter.phase}</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ivory-50">
                      {chapter.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ivory-100/75">{chapter.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>

          <ScrollReveal className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-obsidian-900 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <p className="text-xs font-semibold text-optic">Siap turun ke lapangan?</p>
              <p className="mt-1.5 font-display text-xl font-bold text-ivory-50 sm:text-2xl">
                Pilih slot Vibora atau Bandeja Court sesuai waktu luang Anda.
              </p>
            </div>
            <MagneticButton className="shrink-0">
              <BookingLink
                source="experience_banner"
                className="btn-primary px-7 py-3.5 text-sm"
              >
                <span>Cek Jadwal di AYO</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </BookingLink>
            </MagneticButton>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
