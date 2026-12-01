import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './auth';
import { useLive } from './live';
import { Logo, cn } from './ui';

const items = [
  { to: '/', label: 'Home', icon: '🏠', end: true },
  { to: '/paket', label: 'Paket', icon: '⛺' },
  { to: '/booking', label: 'Booking', icon: '📅' },
  { to: '/chat', label: 'Chat', icon: '💬' },
  { to: '/profil', label: 'Profile', icon: '👤' },
];

const ICONS: Record<string, string> = {
  '/': 'M3 11l9-8 9 8M5 10v10h14V10',
  '/paket': 'M3 20L12 4l9 16H3zM12 4v16M9 20l3-5 3 5',
  '/booking': 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4',
  '/chat': 'M4 5h16v11H9l-5 4z',
  '/profil': 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
};

export default function Layout() {
  const { user } = useAuth();
  const { unreadChat } = useLive();
  const loc = useLocation();
  return (
    <div className="flex min-h-full flex-col">
      <header className="glass-header sticky top-0 z-40" style={{ paddingTop: 'var(--safe-t)' }}>
  <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
    <Link to="/" className="flex items-center gap-2.5">
  <Logo className="h-10" />
  <span className="brand-name md:hidden lg:inline">Oedien <span>Sovista</span></span>
</Link>
    <nav className="glass-nav hidden items-center gap-1 md:flex">
      {[...items, { to: '/berita', label: 'Berita', icon: '', end: false }, { to: '/tentang', label: 'Tentang', icon: '', end: false }, { to: '/kontak', label: 'Kontak', icon: '', end: false }].map((i) => (
        <NavLink key={i.to} to={i.to} end={i.end} className={({ isActive }) => cn('glass-link relative rounded-full px-4 py-2 text-sm font-semibold transition', isActive ? 'is-active' : '')}>
          {i.label}
          {i.to === '/chat' && unreadChat > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-rose px-1.5 text-[10px] text-white">{unreadChat}</span>}
        </NavLink>
      ))}
    </nav>
    {user ? <Link to="/profil" className="btn btn-ghost !py-2 !text-xs">{user.name.split(' ')[0]}</Link> : <Link to="/masuk" className="btn btn-dark !py-2 !text-xs">Masuk</Link>}
  </div>
</header>

      <main key={loc.pathname} className="fade-in flex-1 pb-24 md:pb-0"><Outlet /></main>

      <footer className="hidden bg-ink py-10 text-cream/80 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
          <Logo className="h-10" dark />
          <p className="text-sm">© {new Date().getFullYear()} Oedien Sovista · Sewa tenda pernikahan modern & profesional</p>
        </div>
      </footer>
      <footer className="px-4 pb-28 pt-6 text-center text-xs text-ink-mute md:hidden"><Logo className="mx-auto mb-2 h-8" />© {new Date().getFullYear()} Oedien Sovista</footer>

      <nav className="pill-nav md:hidden" aria-label="Navigasi utama">
  {items.map((i) => (
    <NavLink key={i.to} to={i.to} end={i.end} className={({ isActive }) => cn('pill-item', isActive && 'is-active')}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[i.to]} /></svg>
      <span className="pill-label">{i.label}</span>
      {i.to === '/chat' && unreadChat > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-rose px-1.5 text-[10px] text-white">{unreadChat}</span>}
    </NavLink>
  ))}
</nav>
    </div>
  );
}
