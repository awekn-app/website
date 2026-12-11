"use client";

import { useState } from "react";
import { APP_STORE } from "../../lib/links";
import { StoreCTA, buttonClass } from "../ui";
import s from "./Pricing.module.css";

type Props = {
  monthly: number;
  yearly: number;
  free: string[];
  pro: string[];
  windowDays: number;
};

const usd = (n: number) => `US$${n.toFixed(2)}`;

function Tick() {
  return (
    <svg className={s.tick} viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeOpacity=".35" />
      <path d="M6.5 10.2l2.3 2.3 4.7-5" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Free and Pro side by side, with the Monthly / Yearly toggle (4.5). Prices swap instantly: no rolling digits. */
export default function PricingCards({ monthly, yearly, free, pro }: Props) {
  const [period, setPeriod] = useState<"monthly" | "yearly">("yearly");
  // floored, like the app's paywall, so the saving is never rounded up (US$9.99 / US$39.99: 66%)
  const save = Math.floor((1 - yearly / (monthly * 12)) * 100 + 1e-9);
  return (
    <>
      <div className={s.toggle} data-period={period} role="group" aria-label="Billing period">
        <span className={s.indicator} aria-hidden="true" />
        <button type="button" className={s.opt} aria-pressed={period === "monthly"} onClick={() => setPeriod("monthly")}>Monthly</button>
        <button type="button" className={s.opt} aria-pressed={period === "yearly"} onClick={() => setPeriod("yearly")}>Yearly</button>
      </div>
      <p className={s.save} aria-live="polite">
        {period === "yearly" ? <><b>Save {save}%</b> with a yearly subscription</> : "Billed every month. Cancel any time."}
      </p>

      <div className={s.cards}>
        <div className={s.card}>
          <div className={s.name}>Awekn</div>
          <div className={s.for}>For logging every session</div>
          <div className={s.price}><span className={s.amount}>Free</span><span className={s.per}><span className={s.nw}>for as long</span> <span className={s.nw}>as you lift</span></span></div>
          <div className={s.cta}><a href={APP_STORE} className={buttonClass("secondary", "default", true)} rel="noopener">Start free</a></div>
          <p className={s.under}>No card needed</p>
          <ul className={s.list}>
            {free.map((f) => (<li key={f}><Tick />{f}</li>))}
          </ul>
        </div>
        <div className={`${s.card} ${s.cardPro}`}>
          <div className={s.name}>Awekn Pro</div>
          <div className={s.for}>For everything you have logged</div>
          <div className={s.price}>
            <span className={s.amount}>{usd(period === "yearly" ? yearly : monthly)}</span>
            <span className={s.per}>{period === "yearly" ? <><span className={s.nw}>a year,</span> <span className={s.nw}>{usd(yearly / 12)} a month</span></> : <><span className={s.nw}>a month,</span> <span className={s.nw}>billed monthly</span></>}</span>
          </div>
          <div className={s.cta}><StoreCTA placement="page:/pricing" block /></div>
          <p className={s.under}>Subscribe in the app</p>
          <ul className={s.list}>
            {pro.map((f) => (<li key={f}><Tick />{f}</li>))}
          </ul>
        </div>
      </div>
    </>
  );
}
