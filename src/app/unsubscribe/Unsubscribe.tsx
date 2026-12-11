"use client";

// awekn.com/unsubscribe. The footer link of Awekn's founder notes lands here and nothing happens until
// the button is pressed: link scanners (Outlook Safe Links, corporate gateways) open every link in a mail, so opening
// this page must never unsubscribe. The button POSTs e and t to the email-unsubscribe function exactly as the RFC 8058
// one-click does (lib/unsubscribeLink); the function answers awekn.com's origin, so the page reads the result.
// Account emails (a reset code the person asked for) still arrive either way.

import { useEffect, useState } from "react";
import { Button } from "../v4/ui/Button";
import { DoorHead, doorStyles as s } from "../v4/pages/DoorHead";
import t from "../v4/patterns/type.module.css";
import { UNSUB_BODY, unsubParams, unsubPostUrl, type UnsubParams } from "../lib/unsubscribeLink";

type Phase = "checking" | "ready" | "sending" | "done" | "invalid";

const BY_HAND = "reply to any Awekn email with “unsubscribe” and it is done by hand";

export function Unsubscribe() {
  const [phase, setPhase] = useState<Phase>("checking");
  const [link, setLink] = useState<UnsubParams | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const p = unsubParams(window.location.search);
    setLink(p);
    setPhase(p ? "ready" : "invalid");
  }, []);

  async function confirm() {
    if (!link) return;
    setError(null);
    setPhase("sending");
    try {
      const res = await fetch(unsubPostUrl(link), {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: UNSUB_BODY,
      });
      const body = await res.text().catch(() => "");
      if (res.status === 400) { setPhase("invalid"); return; }
      if (!res.ok || !body.startsWith("You are unsubscribed")) {
        setError(`That did not go through. Try again, or ${BY_HAND}.`);
        setPhase("ready");
        return;
      }
      setPhase("done");
    } catch {
      setError("That did not go through. Check your connection and try again.");
      setPhase("ready");
    }
  }

  if (phase === "checking") {
    return (
      <>
        <DoorHead kicker="Email" title="One moment." />
        <p className={`${t.lead} ${s.line}`}>Checking your link.</p>
      </>
    );
  }

  if (phase === "invalid") {
    return (
      <>
        <DoorHead kicker="Email" title="This link is not whole." />
        <p className={`${t.lead} ${s.line}`}>Open the link from the email again, or {BY_HAND}.</p>
      </>
    );
  }

  if (phase === "done") {
    return (
      <>
        <DoorHead kicker="Email" title="You are unsubscribed." done />
        <p className={`${t.lead} ${s.line}`}>
          No more founder notes to <b>{link?.email}</b>. Account emails, like a password reset code, still arrive when you ask for one.
        </p>
        <p className={`${t.caption} ${s.note}`}>Changed your mind? Reply to any Awekn email.</p>
      </>
    );
  }

  return (
    <>
      <DoorHead kicker="Email" title="Stop these emails?" />
      <p className={`${t.lead} ${s.line}`}>
        Awekn will stop sending founder notes to <b>{link?.email}</b>. Account emails, like a password reset code, still arrive when you ask for one.
      </p>
      {error ? <p role="alert" className={`${t.body} ${s.error}`}>{error}</p> : null}
      <div className={s.actions}>
        <Button onClick={confirm} disabled={phase === "sending"} aria-busy={phase === "sending"}>
          {phase === "sending" ? "Unsubscribing" : "Unsubscribe"}
        </Button>
      </div>
    </>
  );
}
