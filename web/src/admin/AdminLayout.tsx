import { useCallback, useEffect, useState } from 'react';
import { NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../auth';
import { useLive } from '../live';
import { Logo, Spinner, cn } from '../ui';

const menu = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/paket', label: 'Paket' },
  { to: '/admin/pesanan', label: 'Pesanan' },
  { to: '/admin/customer', label: 'Customer' },
  { to: '/admin/pesan', label: 'Pesan' },
  { to: '/admin/pembayaran', label: 'Pembayaran' },
  { to: '/admin/berita', label: 'Berita' },
];

const ICONS: Record<string, string> = {
  '/admin': 'M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z',
  '/admin/paket': 'M3 20L12 4l9 16H3zM12 4v16M9 20l3-5 3 5',
  '/admin/pesanan': 'M9 4h6v3H9zM6 5h12v16H6zM9 12h6M9 16h6',
  '/admin/customer': 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5M17 4.5a3.5 3.5 0 0 1 0 6.5M19 15c2 .7 3 2.3 3 5',
  '/admin/pesan': 'M4 5h16v11H9l-5 4z',
  '/admin/pembayaran': 'M3 6h18v12H3zM3 10h18M7 15h4',
  '/admin/berita': 'M5 4h12v16H5zM17 8h3v10a2 2 0 0 1-2 2M8 8h6M8 12h6M8 16h4',
};

export default function AdminLayout() {
  const { user, loading, logout } = useAuth();
  const { socket } = useLive();
  const nav = useNavigate();
  const loc = useLocation();
  const [unread, setUnread] = useState(0);
  const refresh = useCallback(() => { api<{ stats: { unread_messages: number } }>('GET', '/admin/stats').then((r) => setUnread(r.stats.unread_messages)).catch(() => {}); }, []);
  useEffect(() => { if (user?.role === 'SUPER_ADMIN') refresh(); }, [user, refresh]);
  useEffect(() => {
    if (!socket) return;
    socket.on('message:new', refresh); socket.on('messages:read', refresh);
    return () => { socket.off('message:new', refresh); socket.off('messages:read', refresh); };
  }, [socket, refresh]);
  // Navigasi pil mobile: geser otomatis agar menu aktif terlihat
  useEffect(() => {
  const t = setTimeout(() => {
    document.querySelector('.admin-pill .is-active')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, 380);
  return () => clearTimeout(t);
}, [loc.pathname]);

  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/masuk?next=/admin" replace />;
  if (user.role !== 'SUPER_ADMIN') return <Navigate to="/" replace />;
  const badge = (label: string) => label === 'Pesan' && unread > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-rose px-1.5 text-[10px] text-white">{unread}</span>;
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <header className="glass-header sticky top-0 z-40" style={{ paddingTop: 'var(--safe-t)' }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <Logo className="h-10" />
            <span className="brand-name md:hidden xl:inline">Oedien <span>Sovista</span></span>
          </div>
          <nav className="glass-nav hidden items-center gap-1 md:flex">
            {menu.map((m) => (
              <NavLink key={m.to} to={m.to} end={m.end} className={({ isActive }) => cn('glass-link relative rounded-full px-4 py-2 text-sm font-semibold transition', isActive && 'is-active')}>
                {m.label}{badge(m.label)}
              </NavLink>
            ))}
          </nav>
          <button className="btn btn-ghost !py-2 !text-xs" onClick={() => { logout(); nav('/'); }}>Keluar</button>
        </div>
      </header>

      <main className="mx-auto w-full min-w-0 max-w-7xl flex-1 p-4 pb-28 md:p-8 md:pb-8"><Outlet /></main>

      <nav className="pill-nav admin-pill md:hidden" aria-label="Navigasi admin">
        {menu.map((m) => (
          <NavLink key={m.to} to={m.to} end={m.end} className={({ isActive }) => cn('pill-item', isActive && 'is-active')}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[m.to]} /></svg>
            <span className="pill-label">{m.label}</span>
            {badge(m.label)}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}