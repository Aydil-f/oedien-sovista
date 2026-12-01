import { useState, useEffect, FormEvent } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../auth';
import { Field, Logo } from '../ui';

const onlyDigits = (v: string) => v.replace(/\D/g, '');

export default function Login() {
  const { user, login, requestRegister, verifyRegister } = useAuth();
  const nav = useNavigate();
  const [sp] = useSearchParams();
  const [mode, setMode] = useState<'masuk' | 'daftar'>(sp.get('mode') === 'daftar' ? 'daftar' : 'masuk');
  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '' });
  const [code, setCode] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [err, setErr] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);
  const next = sp.get('next') || '/';

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  if (user) return <Navigate to={user.role === 'SUPER_ADMIN' ? '/admin' : next} replace />;

  const go = (u: { role: string }) => nav(u.role === 'SUPER_ADMIN' ? '/admin' : next, { replace: true });

  const submit = async (e: FormEvent) => {
    e.preventDefault(); setErr(''); setInfo(''); setBusy(true);
    try {
      if (mode === 'masuk') {
        go(await login(f.email, f.password));
      } else if (step === 'form') {
        await requestRegister(f);
        setStep('otp'); setCode(''); setCooldown(60);
        setInfo(`Kode verifikasi sudah dikirim ke ${f.email}. Cek inbox atau folder spam.`);
      } else {
        go(await verifyRegister(f.email.trim().toLowerCase(), code));
      }
    } catch (x: any) { setErr(x.message); } finally { setBusy(false); }
  };

  const resend = async () => {
    setErr(''); setInfo(''); setBusy(true);
    try {
      await requestRegister(f);
      setCode(''); setCooldown(60);
      setInfo('Kode baru sudah dikirim.');
    } catch (x: any) { setErr(x.message); } finally { setBusy(false); }
  };

  const set = (k: keyof typeof f) => (e: any) => setF({ ...f, [k]: e.target.value });
  const switchMode = (m: 'masuk' | 'daftar') => { setMode(m); setStep('form'); setErr(''); setInfo(''); };

  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-ink bg-[radial-gradient(circle_at_top,rgba(201,162,39,.25),transparent_60%)] p-4">
      <form onSubmit={submit} className="card pop w-full max-w-md space-y-4 p-6">
        <div className="flex justify-center"><Logo className="h-14" /></div>

        {step === 'form' && (
          <div className="grid grid-cols-2 rounded-full bg-cream p-1">
            {(['masuk', 'daftar'] as const).map((m) => (
              <button type="button" key={m} onClick={() => switchMode(m)}
                className={`rounded-full py-2 text-sm font-semibold capitalize transition ${mode === m ? 'bg-ink text-cream' : ''}`}>{m}</button>
            ))}
          </div>
        )}

        {step === 'form' ? (
          <>
            {mode === 'daftar' && <Field label="Nama lengkap"><input className="input" required value={f.name} onChange={set('name')} autoComplete="name" /></Field>}
            <Field label="Email"><input className="input" type="email" required value={f.email} onChange={set('email')} autoComplete="email" /></Field>
            {mode === 'daftar' && (
              <Field label="Nomor WhatsApp" hint="Hanya angka, contoh: 081234567890">
                <input className="input" type="tel" inputMode="numeric" pattern="[0-9]{8,15}" minLength={8} maxLength={15} required
                  value={f.phone} onChange={(e) => setF({ ...f, phone: onlyDigits(e.target.value) })} autoComplete="tel" />
              </Field>
            )}
            <Field label="Password" hint={mode === 'daftar' ? 'Minimal 8 karakter' : undefined}>
              <input className="input" type="password" required minLength={mode === 'daftar' ? 8 : 1} value={f.password} onChange={set('password')} autoComplete={mode === 'masuk' ? 'current-password' : 'new-password'} />
            </Field>
          </>
        ) : (
          <>
            <p className="text-sm text-ink/70">Masukkan 6 digit kode yang dikirim ke <b>{f.email}</b>.</p>
            <Field label="Kode verifikasi">
              <input className="input text-center text-2xl tracking-[0.5em]" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required autoFocus
                value={code} onChange={(e) => setCode(onlyDigits(e.target.value))} autoComplete="one-time-code" />
            </Field>
          </>
        )}

        {info && <p className="rounded-2xl bg-cream px-4 py-3 text-sm">{info}</p>}
        {err && <p className="rounded-2xl bg-rose-soft px-4 py-3 text-sm text-rose">{err}</p>}

        <button className="btn btn-gold w-full" disabled={busy || (step === 'otp' && code.length !== 6)}>
          {busy ? 'Memproses…' : mode === 'masuk' ? 'Masuk' : step === 'form' ? 'Kirim Kode Verifikasi' : 'Verifikasi & Buat Akun'}
        </button>

        {step === 'otp' && (
          <div className="flex items-center justify-between text-sm">
            <button type="button" className="underline" onClick={() => { setStep('form'); setErr(''); setInfo(''); }}>Ubah data</button>
            <button type="button" className="font-semibold underline disabled:no-underline disabled:opacity-50" disabled={cooldown > 0 || busy} onClick={resend}>
              {cooldown > 0 ? `Kirim ulang (${cooldown}s)` : 'Kirim ulang kode'}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}