'use client';

// awekn.com/unsubscribe (gap hunt P4 review #2). The footer link of Awekn's update and come-back mail lands here and
// nothing happens until the button is pressed: link scanners (Outlook Safe Links, corporate gateways) open every
// link in a mail, so opening this page must never unsubscribe. The button POSTs e and t to the email-unsubscribe
// function (lib/unsubscribeLink). Receipts and notices about a purchase still arrive either way.

import { useEffect, useState } from 'react';
import { Door, doorStyles as s } from '../site/Door';
import { UNSUB_BODY, unsubParams, unsubPostUrl, type UnsubParams } from '../lib/unsubscribeLink';

type Phase = 'checking' | 'ready' | 'sending' | 'done' | 'invalid';

export default function Unsubscribe() {
  const [phase, setPhase] = useState<Phase>('checking');
  const [link, setLink] = useState<UnsubParams | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const p = unsubParams(window.location.search);
    setLink(p);
    setPhase(p ? 'ready' : 'invalid');
  }, []);

  async function confirm() {
    if (!link) return;
    setError(null);
    setPhase('sending');
    try {
      const res = await fetch(unsubPostUrl(link), {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: UNSUB_BODY,
      });
      const body = await res.text().catch(() => '');
      if (res.status === 400) { setPhase('invalid'); return; }
      if (!res.ok || !body.startsWith('You are unsubscribed')) {
        setError('That did not go through. Try again, or reply to any Awekn email with "unsubscribe".');
        setPhase('ready');
        return;
      }
      setPhase('done');
    } catch {
      setError('No connection. Check it and try again.');
      setPhase('ready');
    }
  }

  if (phase === 'checking') return <Door title="One moment"><p className={s.line}>Checking your link.</p></Door>;

  if (phase === 'invalid') {
    return (
      <Door title="This link is not whole">
        <p className={s.line}>Open the link from the email again, or reply to any Awekn email with &ldquo;unsubscribe&rdquo; and it is done by hand.</p>
      </Door>
    );
  }

  if (phase === 'done') {
    return (
      <Door title="You are unsubscribed">
        <div className={s.done} style={{ marginTop: 26 }} aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 22 22"><path d="M5.5 11.5 L9.2 15 L16.5 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <p className={s.line}>No more updates or come-back notes to <b>{link?.email}</b>. Receipts and notices about a purchase you made still arrive.</p>
        <p className={s.note}>Changed your mind? Reply to any Awekn email.</p>
      </Door>
    );
  }

  return (
    <Door title="Stop these emails?">
      <p className={s.line}>Awekn will stop sending updates and come-back notes to <b>{link?.email}</b>. Receipts and notices about a purchase you made still arrive.</p>
      {error ? <p role="alert" className={`${s.line} ${s.error}`}>{error}</p> : null}
      <div className={s.actions}>
        <button type="button" className={s.primary} onClick={confirm} disabled={phase === 'sending'}>
          {phase === 'sending' ? 'Unsubscribing' : 'Unsubscribe'}
        </button>
      </div>
    </Door>
  );
}
