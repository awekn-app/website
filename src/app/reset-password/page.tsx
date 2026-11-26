'use client';

// awekn.com/reset-password (2026-07-16; on brand 2026-11-26). The password-recovery landing page.
//
// Supabase emails a verify link whose redirect lands here (or on the site root, from which
// components/RecoveryRedirect.tsx forwards it) with the recovery session in the URL fragment:
// #access_token=...&type=recovery. With the app installed, the same link opens the app (a universal link); this
// page is for everyone else. It reads the token, wipes it from the address bar, sets the new password through the
// auth REST API, then signs every other session out. No SDK, no server; the publishable key is public by design.

import { useEffect, useRef, useState } from 'react';
import { Door, doorStyles as s } from '../site/Door';
import { StoreLink } from '../site/Campaign';
import { WEB_APP } from '../lib/links';

const SUPABASE_URL = 'https://ggibohelhxqkyeyqrlub.supabase.co';
// Supabase PUBLISHABLE key - explicitly public (shipped in every client). RLS is the real boundary.
const SUPABASE_ANON = 'sb_publishable_VLoO3b7QNGP0pXAp_SVfXw_mNjlQmqQ';
const MIN = 8;

type Phase = 'checking' | 'ready' | 'submitting' | 'done' | 'invalid';

export default function ResetPassword() {
  const [phase, setPhase] = useState<Phase>('checking');
  const [token, setToken] = useState<string | null>(null);
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // the fragment is read once: the address bar is wiped right after, so a second run (React's dev double effect)
  // must not read the empty one
  const hash = useRef<string | null>(null);

  useEffect(() => {
    hash.current ??= window.location.hash || '';
    const params = new URLSearchParams(hash.current.replace(/^#/, ''));
    const at = params.get('access_token');
    if (at && params.get('type') === 'recovery') {
      setToken(at);
      setPhase('ready');
    } else {
      setPhase('invalid');
    }
    // the token never stays in the address bar or history
    try { window.history.replaceState(null, '', window.location.pathname); } catch {}
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (pw.length < MIN) { setError(`Use at least ${MIN} characters.`); return; }
    if (pw !== confirm) { setError('The two passwords do not match.'); return; }
    if (!token) { setPhase('invalid'); return; }
    setPhase('submitting');
    const headers = { apikey: SUPABASE_ANON, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
    try {
      const res = await fetch(SUPABASE_URL + '/auth/v1/user', { method: 'PUT', headers, body: JSON.stringify({ password: pw }) });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as Record<string, string>;
        const code = String(body.error_code || body.code || '');
        const msg = String(body.msg || body.error_description || body.message || '');
        if (res.status === 401 || res.status === 403 || /expired|invalid|jwt|token/i.test(msg)) setPhase('invalid');
        else if (code === 'same_password' || /same|different from the old/i.test(msg)) { setError('That is your current password. Pick a new one.'); setPhase('ready'); }
        else if (code === 'weak_password' || /weak|should/i.test(msg)) { setError('Pick a stronger password: longer, and not a common one.'); setPhase('ready'); }
        else if (res.status === 429) { setError('Too many tries. Wait a minute, then try again.'); setPhase('ready'); }
        else { setError('The password was not saved. Try again.'); setPhase('ready'); }
        return;
      }
      // every other device signs out (someone who had the old password is out); this one's token ends here too
      await fetch(SUPABASE_URL + '/auth/v1/logout?scope=others', { method: 'POST', headers }).catch(() => {});
      setToken(null);
      setPhase('done');
    } catch {
      setError('No connection. Check it and try again.');
      setPhase('ready');
    }
  }

  if (phase === 'checking') return <Door title="One moment"><p className={s.line}>Checking your link.</p></Door>;

  if (phase === 'invalid') {
    return (
      <Door title="Link expired">
        <p className={s.line}>Each reset link works once, for an hour. Ask for a new one from the sign-in screen in Awekn, or at app.awekn.com.</p>
        <div className={s.actions}>
          <a className={s.primary} href={`${WEB_APP}/sign-in?reset=1`}>Send a new link</a>
          <StoreLink className={s.quiet}>Get Awekn on the App Store</StoreLink>
        </div>
      </Door>
    );
  }

  if (phase === 'done') {
    return (
      <Door title="You are set">
        <div className={s.done} aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 22 22"><path d="M5.5 11.5 L9.2 15 L16.5 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <p className={s.line}>Your password is changed and your other devices are signed out. Sign in with your email and the new password, in the app or on the web. Apple or Google sign-in still works too.</p>
        <div className={s.actions}>
          <span className={s.phoneOnly}><a className={s.primary} href="awekn://">Open Awekn</a></span>
          <a className={s.quiet} href={`${WEB_APP}/sign-in`}>Sign in on the web</a>
        </div>
      </Door>
    );
  }

  return (
    <Door title="Choose a new password">
      <p className={s.line}>For your Awekn account. Every other device signs out after.</p>
      <form className={s.form} onSubmit={submit} noValidate>
        <label className={s.label}>
          New password
          <input className={s.input} type={show ? 'text' : 'password'} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" autoFocus maxLength={128} placeholder={`At least ${MIN} characters`} />
        </label>
        <label className={s.label}>
          Type it again
          <input className={s.input} type={show ? 'text' : 'password'} value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" maxLength={128} />
        </label>
        <button type="button" className={s.toggle} onClick={() => setShow((v) => !v)} aria-pressed={show}>{show ? 'Hide' : 'Show'} the password</button>
        {error ? <p role="alert" className={s.error}>{error}</p> : null}
        <div className={s.formActions}>
          <button type="submit" className={s.primary} disabled={phase === 'submitting'}>{phase === 'submitting' ? 'Saving' : 'Save the password'}</button>
        </div>
      </form>
    </Door>
  );
}
