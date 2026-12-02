import { Link } from 'react-router-dom';
import { PackageCard, PackageSkeletons, ErrorBox, TentArt, useFetch } from '../ui';
import type { Pkg } from '../types';

const highlights = [
  ['⛺', 'Tenda Berkualitas', 'Rangka kokoh dan terpal bersih untuk segala cuaca.'],
  ['✨', 'Dekorasi Elegan', 'Backdrop, lampu, dan pelaminan yang tertata cantik.'],
  ['🏷️', 'Harga Transparan', 'Semua isi paket jelas, tanpa biaya tersembunyi.'],
  ['🤝', 'Tim Profesional', 'Pasang dan bongkar tepat waktu oleh tim berpengalaman.'],
];

export default function Home() {
  const { data, error, loading, reload } = useFetch<{ packages: Pkg[] }>('/packages');
  const featured = (data?.packages || []).slice(0, 3);
  const from = data?.packages.length ? Math.min(...data.packages.map((p) => p.price)) : 0;
  return (
    <>
      <section className="relative text-cream">
        <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 py-10 md:grid-cols-2 md:gap-10 md:py-20">
          <div className="space-y-5">
            <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Wujudkan Pernikahan Impianmu <span className="text-gold-light">Bersama Kami</span>
            </h1>
            <p className="max-w-lg text-cream/80">
              Sewa tenda pernikahan elegan, modern, dan siap membuat hari spesialmu semakin berkesan.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/paket" className="btn btn-gold">Lihat Paket Tenda</Link>
              <Link to="/booking" className="btn border border-cream/30 text-cream hover:bg-white/10">Pesan Sekarang</Link>
            </div>
            {from > 0 && (
              <p className="text-sm text-cream/60">
                Mulai dari <b className="text-gold-light">Rp {from.toLocaleString('id-ID')}</b>
              </p>
            )}
          </div>
          <TentArt className="mx-auto w-full max-w-xs drop-shadow-2xl sm:max-w-sm md:max-w-md" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {highlights.map(([i, t, d]) => (
            <div key={t} className="card p-5"><div className="text-3xl">{i}</div><h3 className="mt-2 text-base font-bold">{t}</h3><p className="mt-1 text-xs text-ink-mute">{d}</p></div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="mb-5 flex items-end justify-between"><h2 className="text-2xl font-bold">Pilihan Paket</h2><Link to="/paket" className="text-sm font-semibold text-gold-dark">Lihat semua →</Link></div>
        {loading ? <PackageSkeletons /> : error ? <ErrorBox message={error} onRetry={reload} /> :
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{featured.map((p) => <PackageCard key={p.id} p={p} />)}</div>}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="rounded-3xl bg-gradient-to-br from-gold to-gold-dark p-8 text-center text-white md:p-12">
          <h2 className="text-2xl font-bold md:text-3xl">Siap Membuat Pernikahanmu Lebih Berkesan?</h2>
          <Link to="/booking" className="btn btn-dark mt-6">Booking Sekarang</Link>
        </div>
      </section>
    </>
  );
}