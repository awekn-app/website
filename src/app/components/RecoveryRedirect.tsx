'use client';

// RecoveryRedirect (2026-07-16, widened 2026-11-26). Supabase email links redirect to the project's Site URL (the
// awekn.com root) when their own redirect is not allowed, with the session or the result in the URL. Mounted
// app-wide in layout.tsx, this forwards such a landing to the page that handles it, keeping the query and the
// fragment: a password recovery to /reset-password, a confirmed signup, a changed email, a sign-in link or an
// expired link to /auth/confirm (lib/authLink). A link never dead-ends on the marketing page.

import { useEffect } from 'react';
import { belongsOnConfirm } from '../lib/authLink';

export default function RecoveryRedirect() {
  useEffect(() => {
    const { pathname: path, search, hash } = window.location;
    if (path !== '/reset-password' && /type=recovery/.test(hash) && /access_token=/.test(hash)) {
      window.location.replace('/reset-password' + hash);
      return;
    }
    if (belongsOnConfirm(path || '/', search, hash)) window.location.replace('/auth/confirm' + search + hash);
  }, []);
  return null;
}
