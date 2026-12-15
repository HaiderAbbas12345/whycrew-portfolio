"use client";

import { useState } from "react";

/**
 * List-price rates behind the estimate, as published in the content doc
 * (November 2026).
 *
 * SENTINEL_PAYG: Microsoft Sentinel pay-as-you-go per GB (East US).
 * ELASTIC_INGEST / ELASTIC_RETAIN: Elastic Security Serverless, Complete —
 * per-GB ingest by monthly volume tier and per GB-month retention by stored
 * volume tier, each as [tier ceiling in GB, rate].
 * PER_EMPLOYEE: per-employee monthly rate. MANAGED_LOW/HIGH: managed SIEM
 * per-endpoint monthly range. LOADED: one analyst at the BLS median of
 * $129,180, with wages at about 70% of total compensation.
 */
const SENTINEL_PAYG = 4.3;
const ELASTIC_INGEST: [number, number][] = [
  [1500, 0.6],
  [3000, 0.39],
  [6000, 0.27],
  [15000, 0.18],
  [30000, 0.126],
  [60000, 0.12],
  [150000, 0.114],
  [Infinity, 0.111],
];
const ELASTIC_RETAIN: [number, number][] = [
  [10000, 0.04],
  [20000, 0.032],
  [50000, 0.03],
  [100000, 0.028],
  [250000, 0.026],
  [1e6, 0.022],
  [2.5e6, 0.02],
  [Infinity, 0.0188],
];
const PER_EMPLOYEE = 16;
const MANAGED_LOW = 8;
const MANAGED_HIGH = 45;
const LOADED = 184543;

/** Cost of `x` GB on a tiered rate card, each tier billed at its own rate. */
function tiered(x: number, tiers: [number, number][]) {
  let cost = 0;
  let lo = 0;
  for (const [hi, rate] of tiers) {
    if (x > lo) cost += (Math.min(x, hi) - lo) * rate;
    lo = hi;
  }
  return cost;
}

const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

/** Blank, negative or non-numeric input counts as zero. */
const num = (s: string) => {
  const x = parseFloat(s);
  return Number.isFinite(x) && x > 0 ? x : 0;
};

const FIELD =
  "w-full rounded-md border border-line bg-void px-3 py-2.5 font-mono text-[15px] text-bright focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/40";
const LABEL =
  "font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-faint";
const SMALL = "font-mono text-[10.5px] uppercase tracking-[0.08em] text-faint";

export function SiemCostCalculator() {
  const [gbIn, setGb] = useState("50");
  const [retIn, setRet] = useState("90");
  const [empIn, setEmp] = useState("300");
  const [epIn, setEp] = useState("400");
  const [anIn, setAn] = useState("2");

  const gb = num(gbIn);
  const ret = num(retIn);
  const emp = num(empIn);
  const ep = num(epIn);
  const an = num(anIn);
  const staff = an * LOADED;
  const analysts = `With your ${an} analyst${an === 1 ? "" : "s"}`;

  const cards: {
    title: string;
    model: string;
    platform: number;
    note: string;
  }[] = [
    {
      title: "Cloud SIEM, per GB",
      model: "Pay-as-you-go at $4.30 per GB",
      platform: gb * SENTINEL_PAYG * 365,
      note: "Commitment tiers start at 50 GB a day.",
    },
    {
      title: "Low-cost SIEM, per GB",
      model:
        "Serverless tiered rate card, from $0.60 per GB plus $0.04 per GB-month kept",
      platform:
        12 * (tiered(gb * 30, ELASTIC_INGEST) + tiered(gb * ret, ELASTIC_RETAIN)),
      note: "Cheapest rate card, but you do more of the detection engineering.",
    },
    {
      title: "Per-employee SIEM",
      model: "$16 per employee a month, unlimited data",
      platform: emp * PER_EMPLOYEE * 12,
      note: "Predictable when log volume is high and headcount is modest.",
    },
  ];

  const field = (
    id: string,
    label: string,
    value: string,
    set: (v: string) => void,
    min: number,
    step?: number
  ) => (
    <label htmlFor={id} className="flex min-w-0 flex-col gap-1.5">
      <span className={LABEL}>{label}</span>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        step={step}
        value={value}
        onChange={(e) => set(e.target.value)}
        className={FIELD}
      />
    </label>
  );

  return (
    <section
      id="calc"
      aria-label="SIEM cost calculator"
      className="mt-6 rounded-lg border border-line bg-surface/70 p-5 sm:p-7"
    >
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {field("gb", "Daily log volume (GB a day)", gbIn, setGb, 1)}
        <label htmlFor="ret" className="flex min-w-0 flex-col gap-1.5">
          <span className={LABEL}>Searchable retention</span>
          <select
            id="ret"
            value={retIn}
            onChange={(e) => setRet(e.target.value)}
            className={FIELD}
          >
            <option value="30">30 days</option>
            <option value="90">90 days</option>
            <option value="180">180 days</option>
            <option value="365">12 months</option>
          </select>
        </label>
        {field("emp", "Employees", empIn, setEmp, 1)}
        {field("ep", "Endpoints and servers", epIn, setEp, 1)}
        {field("an", "Your security analysts (FTE)", anIn, setAn, 0, 0.5)}
      </div>

      <div aria-live="polite" className="mt-6 grid gap-3 sm:grid-cols-2">
        {cards.map((c) => (
          <div
            key={c.title}
            className="flex min-w-0 flex-col rounded-lg border border-line/70 bg-surface-2/50 p-4"
          >
            <h4 className="text-[15px] font-semibold text-bright">{c.title}</h4>
            <p className="mt-0.5 font-mono text-[11.5px] leading-snug text-faint">
              {c.model}
            </p>
            <p className="mt-3.5 text-[1.4rem] font-bold tabular-nums tracking-tight text-warn">
              {usd(c.platform)}
            </p>
            <p className={SMALL}>Platform a year</p>
            <p className="mt-2.5 text-[1.4rem] font-bold tabular-nums tracking-tight text-bright">
              {usd(c.platform + staff)}
            </p>
            <p className={SMALL}>{analysts}</p>
            <p className="mt-3 text-[13px] leading-relaxed text-body">
              {c.note}
            </p>
          </div>
        ))}
        <div className="flex min-w-0 flex-col rounded-lg border border-line/70 bg-surface-2/50 p-4">
          <h4 className="text-[15px] font-semibold text-bright">Managed SIEM</h4>
          <p className="mt-0.5 font-mono text-[11.5px] leading-snug text-faint">
            $8 to $45 per endpoint a month
          </p>
          <p className="mt-3.5 text-[1.4rem] font-bold tabular-nums tracking-tight text-warn">
            {usd(ep * MANAGED_LOW * 12)} to {usd(ep * MANAGED_HIGH * 12)}
          </p>
          <p className={SMALL}>Service fee a year, analysts included</p>
          <p className="mt-3 text-[13px] leading-relaxed text-body">
            Check which retention and response hours are covered.
          </p>
        </div>
      </div>

      <p className="mt-5 text-[12px] leading-relaxed text-faint">
        Assumptions. Analysts at the US median salary of $129,180 plus benefits
        (wages are about 70% of total pay), so $184,543 each. List prices only,
        excluding deployment, integrations, add-on modules, taxes and
        negotiated discounts. Estimates, not quotes.
      </p>
    </section>
  );
}
