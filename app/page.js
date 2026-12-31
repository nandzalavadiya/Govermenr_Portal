'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Home() {
  const [mode, setMode] = useState('login');
  const [f, setF] = useState({ name: '', email: '', password: '', otp: '' });
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [profile, setProfile] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!user) return setProfile(null);
    supabase.from('profiles').select('name, role').eq('id', user.id).single()
      .then(({ data }) => setProfile(data));
  }, [user]);

  const input = (key, type, label) => (
    <input type={type} placeholder={label} aria-label={label} value={f[key]} required
      minLength={key === 'password' ? 8 : undefined}
      onChange={e => setF({ ...f, [key]: e.target.value })} />
  );

  async function submit(e) {
    e.preventDefault(); setBusy(true); setMsg('');
    const { email, password, name, otp } = f;
    const { error } =
      mode === 'register' ? await supabase.auth.signUp({ email, password, options: { data: { name } } })
      : mode === 'verify' ? await supabase.auth.verifyOtp({ email, token: otp.trim(), type: 'signup' })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setMsg(error.message);
    if (mode === 'register') { setMode('verify'); setMsg('OTP sent. Check your email.'); }
  }

  if (user) return (
    <main>
      <h1>DailyRank</h1>
      <p>Welcome, {profile?.name || user.email}</p>
      <p>Role: {profile?.role || 'loading…'}</p>
      <button onClick={() => supabase.auth.signOut()}>Log out</button>
    </main>
  );

  return (
    <main>
      <h1>DailyRank</h1>
      <p>One Quiz Every Day. One Step Closer to Your Government Job.</p>
      <form onSubmit={submit}>
        {mode === 'register' && input('name', 'text', 'Full name')}
        {mode !== 'verify' && input('email', 'email', 'Email')}
        {mode !== 'verify' && input('password', 'password', 'Password (8+ characters)')}
        {mode === 'verify' && input('otp', 'text', 'Email OTP')}
        <button disabled={busy}>{busy ? 'Please wait…' : { login: 'Log in', register: 'Register', verify: 'Verify OTP' }[mode]}</button>
      </form>
      <p role="status">{msg}</p>
      <button className="link" onClick={() => { setMsg(''); setMode(mode === 'login' ? 'register' : 'login'); }}>
        {mode === 'login' ? 'Create a new account' : 'Back to login'}
      </button>
    </main>
  );
}
