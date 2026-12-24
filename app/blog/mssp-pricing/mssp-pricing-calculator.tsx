"use client";

import { useEffect, useRef, useState } from "react";

/**
 * MSSP pricing calculator — the logic behind the estimate, as published in the
 * content design.
 *
 * Vendor tools use Huntress list prices with a 50-unit minimum per product
 * (EDR per endpoint, ITDR per identity, SIEM per data source, awareness
 * training per learner). The other five levels multiply users by the per-user
 * ranges in the article, with a $300 to $1,000 monthly minimum for very small
 * teams. Healthcare and financial services add a 20% to 40% compliance premium
 * at the Basic, Core and Advanced levels; prepaid or multi-year contracts take
 * 10% to 20% off, except for vendor tools. IN_HOUSE is five analysts at the BLS
 * May 2025 median of $129,180.
 */
const IN_HOUSE = 645900;
const SEAT_MIN = 50;

type Level = "tools" | "basic" | "core" | "advanced" | "regulated" | "it";

const LEVEL_KEYS: Level[] = [
  "tools",
  "basic",
  "core",
  "advanced",
  "regulated",
  "it",
];

const LEVELS: Record<
  Level,
  { name: string; hint: string; desc: string; range?: [number, number]; plus?: boolean }
> = {
  tools: {
    name: "Vendor tools",
    hint: "About $22 / user",
    desc: "Round-the-clock monitoring by the vendor. Your team sets up the tools and handles most follow-up work.",
  },
  basic: {
    name: "Basic",
    hint: "$25 to $40 / user",
    range: [25, 40],
    desc: "Device protection, email security, multi-factor login and business-hours response.",
  },
  core: {
    name: "Core",
    hint: "$40 to $70 / user",
    range: [40, 70],
    desc: "24/7 monitoring by the provider's team, plus login protection, staff training and vulnerability scans.",
  },
  advanced: {
    name: "Advanced",
    hint: "$70 to $100 / user",
    range: [70, 100],
    desc: "Core plus incident response hours, compliance support and security advice.",
  },
  regulated: {
    name: "Regulated or complex",
    hint: "$100 to $200+ / user",
    range: [100, 200],
    plus: true,
    desc: "Advanced plus a dedicated team, custom response times and industry-specific tools.",
  },
  it: {
    name: "Security + managed IT",
    hint: "$200 to $400 / user",
    range: [200, 400],
    desc: "Security plus help desk, patching, backup and device support.",
  },
};

const INDUSTRY = {
  general: "General business",
  health: "Healthcare (HIPAA)",
  finance: "Financial services",
  defense: "Defense (CMMC)",
  retail: "Retail (PCI DSS)",
} as const;

const CONTRACT = {
  monthly: "12 months, monthly",
  prepaid: "Prepaid or multi-year",
} as const;

interface Inputs {
  users: string;
  laptops: string;
  servers: string;
  sources: string;
  level: Level;
  industry: keyof typeof INDUSTRY;
  contract: keyof typeof CONTRACT;
  ir: string;
}

/** The worked example in the article: 100 users, 150 endpoints, 20 sources. */
const DEF: Inputs = {
  users: "100",
  laptops: "120",
  servers: "30",
  sources: "20",
  level: "core",
  industry: "general",
  contract: "monthly",
  ir: "0",
};

const STORAGE_KEY = "mc-calc-2027";

/** Blank, non-numeric or below-minimum input counts as the minimum. */
function num(s: string, min: number) {
  const v = parseInt(s, 10);
  return Math.round(Number.isFinite(v) && v >= min ? v : min);
}

const usd = (x: number, cents = false) =>
  "$" +
  x.toLocaleString("en-US", {
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  });

/** Per-unit rate: two decimals unless the value is already a whole number. */
const unit = (x: number) => usd(x, Math.abs(x - Math.round(x)) > 0.004);

/** "About $X" when both ends collapse, otherwise "$lo to $hi". */
const span = (
  a: number,
  b: number,
  f: (n: number) => string = usd,
  p = ""
) => (f(a) === f(b) ? "About " + f(a) : f(a) + " to " + f(b) + p);

interface Scenario {
  users: number;
  ends: number;
  sources: number;
  industry: Inputs["industry"];
  contract: Inputs["contract"];
  ir: number;
}

function cost(level: Level, s: Scenario): [number, number] {
  if (level === "tools") {
    const m = (x: number) => Math.max(SEAT_MIN, x);
    const t =
      m(s.ends) * 8.99 + m(s.users) * 4.8 + m(s.sources) * 4 + m(s.users) * 2.08;
    return [t, t];
  }
  const [r0, r1] = LEVELS[level].range!;
  let a = r0 * s.users;
  let b = r1 * s.users;
  if (
    (s.industry === "health" || s.industry === "finance") &&
    (level === "basic" || level === "core" || level === "advanced")
  ) {
    a *= 1.2;
    b *= 1.4;
  }
  if (s.contract === "prepaid") {
    a *= 0.8;
    b *= 0.9;
  }
  return [Math.max(a, 300), Math.max(b, 1000)];
}

const FIELD =
  "w-full rounded-md border border-line bg-void px-3 py-2.5 font-mono text-[15px] text-bright focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/40";
const SELECT =
  "w-full rounded-md border border-line bg-void px-3 py-2.5 text-[14px] text-bright focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/40";
const LABEL =
  "font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-faint";
const BTN =
  "inline-flex cursor-pointer items-center rounded-md px-[18px] py-3 text-[14px] font-semibold transition-colors";

export function MsspPricingCalculator() {
  const [v, setV] = useState<Inputs>(DEF);
  const [toast, setToast] = useState("");
  const [fallback, setFallback] = useState<string | null>(null);
  const fallbackRef = useRef<HTMLTextAreaElement>(null);
  const loaded = useRef(false);
  // Keep laptop and server counts in step with headcount until the reader
  // edits either one by hand, matching the design's auto-scaling inputs.
  const auto = useRef(true);

  // Restore the last scenario after hydration, so the server HTML (the worked
  // example) and the first client render agree.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && saved.level in LEVELS) {
        const next = { ...DEF };
        for (const k of Object.keys(DEF) as (keyof Inputs)[]) {
          if (saved[k] !== undefined && saved[k] !== null) {
            (next as Record<string, unknown>)[k] =
              typeof DEF[k] === "string" ? String(saved[k]) : saved[k];
          }
        }
        auto.current = false;
        setV(next);
      }
    } catch {
      /* storage blocked or corrupt — keep the example */
    }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(v));
    } catch {
      /* storage blocked — the estimate still works */
    }
  }, [v]);

  useEffect(() => {
    if (fallback !== null) {
      fallbackRef.current?.focus();
      fallbackRef.current?.select();
    }
  }, [fallback]);

  const set = <K extends keyof Inputs>(k: K, val: Inputs[K]) =>
    setV((p) => ({ ...p, [k]: val }));

  // Editing users rescales devices while auto is on; editing a device count
  // turns auto off so the reader's own numbers stand.
  const setUsers = (val: string) =>
    setV((p) => {
      const next = { ...p, users: val };
      if (auto.current) {
        const u = num(val, 1);
        next.laptops = String(Math.round(u * 1.2));
        next.servers = String(Math.round(u * 0.3));
      }
      return next;
    });

  const setDevice = (k: "laptops" | "servers", val: string) => {
    auto.current = false;
    set(k, val);
  };

  const s: Scenario = {
    users: num(v.users, 1),
    ends: num(v.laptops, 0) + num(v.servers, 0),
    sources: num(v.sources, 0),
    industry: v.industry,
    contract: v.contract,
    ir: num(v.ir, 0),
  };

  const level = v.level;
  const plus = LEVELS[level].plus ? "+" : "";
  const [lo, hi] = cost(level, s);

  const all = LEVEL_KEYS.map((k) => {
    const [klo, khi] = cost(k, s);
    return { k, lo: klo, hi: khi };
  });
  const max = Math.max(...all.map((a) => a.hi)) || 1;

  const monthly =
    lo === hi ? (
      <>
        <span className="px-[0.3em] text-[0.55em] font-medium text-faint">
          About
        </span>
        {usd(lo)}
      </>
    ) : (
      <>
        {usd(lo)}
        <span className="px-[0.3em] text-[0.55em] font-medium text-faint">
          to
        </span>
        {usd(hi)}
        {plus}
      </>
    );

  const perUser = span(lo / s.users, hi / s.users, unit, plus);
  const perEnd = s.ends
    ? span(lo / s.ends, hi / s.ends, unit, plus)
    : "Add devices to see this";
  const firstYear = span(
    lo * 12 + s.ir * 150,
    hi * 12 + s.ir * 500 + (level === "tools" ? 0 : 10000),
    usd,
    plus
  );

  const notes: string[] = [];
  if (s.industry === "health" || s.industry === "finance") {
    notes.push(
      level === "basic" || level === "core" || level === "advanced"
        ? "Includes a 20% to 40% compliance premium."
        : level === "tools"
          ? "Vendor list prices stay the same for every industry."
          : "Compliance work is usually part of this level, so no extra premium is added."
    );
  }
  if (s.industry === "defense" || s.industry === "retail") {
    notes.push(
      "No reliable published premium exists for this industry, so none is added. Expect extra evidence and reporting work."
    );
  }
  if (level !== "tools" && s.users * LEVELS[level].range![0] < 300) {
    notes.push("A minimum monthly fee applies to a team this small.");
  }
  if (level === "tools") {
    notes.push(
      "Vendor tools do not include deployment, integration or daily management."
    );
  }

  const pct = Math.round((hi * 12) / IN_HOUSE * 100);

  const summary = [
    `MSSP cost estimate, ${LEVELS[level].name}`,
    `${s.users} users, ${s.ends} endpoints, ${s.sources} log sources`,
    `Monthly ${span(lo, hi, usd, plus)}`,
    `Yearly ${span(lo * 12, hi * 12, usd, plus)}`,
    "Planning estimate, not a quote. WhyCrew MSSP Pricing Calculator",
  ].join("\n");

  const copy = () => {
    const ok = () => {
      setToast("Copied");
      setFallback(null);
    };
    const no = () => {
      setFallback(summary);
      setToast("Select and copy the text below");
    };
    try {
      navigator.clipboard.writeText(summary).then(ok, no);
    } catch {
      no();
    }
  };

  const reset = () => {
    auto.current = true;
    setV(DEF);
    setToast("Example restored");
  };

  const numField = (
    id: string,
    label: string,
    value: string,
    onChange: (val: string) => void,
    min: number,
    maxVal: number
  ) => (
    <label htmlFor={id} className="flex min-w-0 flex-col gap-1.5">
      <span className={LABEL}>{label}</span>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={maxVal}
        value={value}
        onChange={(ev) => onChange(ev.target.value)}
        className={FIELD}
      />
    </label>
  );

  return (
    <section
      aria-label="MSSP pricing calculator"
      className="mt-6 rounded-lg border border-line bg-surface/70 p-5 sm:p-[26px]"
    >
      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent">
        Free tool · MSSP Pricing Calculator
      </p>
      <p className="mt-3 text-[15px] leading-[1.7] text-body">
        Planning estimates in US dollars for 2027 budgets.
      </p>

      <div className="mt-5 grid gap-[22px]">
        <form
          className="grid min-w-0 gap-3.5"
          noValidate
          onSubmit={(ev) => ev.preventDefault()}
        >
          <div className="grid grid-cols-1 items-end gap-3 min-[560px]:grid-cols-2 min-[700px]:grid-cols-4">
            {numField("mc-users", "Employees or users", v.users, setUsers, 1, 100000)}
            {numField(
              "mc-laptops",
              "Laptops and workstations",
              v.laptops,
              (val) => setDevice("laptops", val),
              0,
              200000
            )}
            {numField(
              "mc-servers",
              "Servers and cloud workloads",
              v.servers,
              (val) => setDevice("servers", val),
              0,
              100000
            )}
            {numField(
              "mc-sources",
              "Log sources",
              v.sources,
              (val) => set("sources", val),
              0,
              10000
            )}
          </div>

          <div role="radiogroup" aria-label="Service level">
            <p className={LABEL}>Service level</p>
            <div className="mt-2 grid grid-cols-2 gap-2 min-[700px]:grid-cols-3">
              {LEVEL_KEYS.map((k) => (
                <label key={k} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name="mc-level"
                    id={`mc-lv-${k}`}
                    value={k}
                    checked={v.level === k}
                    onChange={() => set("level", k)}
                    className="peer absolute inset-0 opacity-0"
                  />
                  <span className="flex h-full flex-col gap-0.5 rounded-lg border border-line bg-void px-3 py-2.5 transition-colors peer-checked:border-accent peer-checked:bg-accent/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                    <b className="text-[14px] font-semibold text-bright">
                      {LEVELS[k].name}
                    </b>
                    <small className="font-mono text-[11px] leading-snug text-faint">
                      {LEVELS[k].hint}
                    </small>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-end gap-3 min-[560px]:grid-cols-3">
            <label htmlFor="mc-industry" className="flex min-w-0 flex-col gap-1.5">
              <span className={LABEL}>Industry</span>
              <select
                id="mc-industry"
                value={v.industry}
                onChange={(ev) =>
                  set("industry", ev.target.value as Inputs["industry"])
                }
                className={SELECT}
              >
                {Object.entries(INDUSTRY).map(([k, t]) => (
                  <option key={k} value={k}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label htmlFor="mc-contract" className="flex min-w-0 flex-col gap-1.5">
              <span className={LABEL}>Contract</span>
              <select
                id="mc-contract"
                value={v.contract}
                onChange={(ev) =>
                  set("contract", ev.target.value as Inputs["contract"])
                }
                className={SELECT}
              >
                {Object.entries(CONTRACT).map(([k, t]) => (
                  <option key={k} value={k}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            {numField(
              "mc-ir",
              "Extra response hours a year",
              v.ir,
              (val) => set("ir", val),
              0,
              5000
            )}
          </div>
        </form>

        <div
          aria-live="polite"
          className="min-w-0 rounded-lg border border-line/70 bg-surface-2/50 p-[18px]"
        >
          <p className={LABEL}>Estimated monthly cost</p>
          <p className="mt-1.5 mb-1 text-[clamp(1.6rem,4vw,2.2rem)] font-bold leading-[1.15] tabular-nums tracking-tight text-warn">
            {monthly}
          </p>
          <p className="mb-3.5 text-[13.5px] leading-relaxed text-body">
            {LEVELS[level].desc}
          </p>

          <dl className="mb-4 grid grid-cols-2 gap-2.5">
            {(
              [
                ["Per year", span(lo * 12, hi * 12, usd, plus)],
                ["Per user a month", perUser],
                ["Per endpoint a month", perEnd],
                ["First year with onboarding and extra hours", firstYear],
              ] as [string, string][]
            ).map(([k, val]) => (
              <div key={k} className="min-w-0 border-t border-line/70 pt-2">
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-faint">
                  {k}
                </dt>
                <dd className="mt-0.5 break-words font-mono text-[14px] font-semibold tabular-nums text-bright">
                  {val}
                </dd>
              </div>
            ))}
          </dl>

          {notes.length > 0 && (
            <p className="mb-3.5 rounded-r-md border-l-[3px] border-accent/50 bg-accent/8 px-3.5 py-2.5 text-[13px] leading-relaxed text-body">
              {notes.join(" ")}
            </p>
          )}

          <p className={`${LABEL} mb-2.5`}>
            All six levels for this company, per month
          </p>
          <div className="mt-1 mb-[22px] grid gap-4">
            {all.map((a) => {
              const on = a.k === level;
              const left = a.lo === a.hi ? 0 : (a.lo / max) * 100;
              const width = Math.max(
                a.lo === a.hi ? (a.hi / max) * 100 : ((a.hi - a.lo) / max) * 100,
                1.5
              );
              return (
                <div
                  key={a.k}
                  className="grid grid-cols-[120px_minmax(0,1fr)] items-center gap-2.5 text-[12.5px]"
                >
                  <span className={on ? "font-semibold text-bright" : "text-faint"}>
                    {LEVELS[a.k].name}
                  </span>
                  <div className="relative h-[18px] rounded bg-void">
                    <div
                      className={`absolute inset-y-0 rounded transition-[left,width] duration-250 ease-out motion-reduce:transition-none ${
                        on ? "bg-accent" : "bg-[#0d9488] opacity-55"
                      }`}
                      style={{
                        left: `${left.toFixed(2)}%`,
                        width: `${width.toFixed(2)}%`,
                      }}
                    />
                    <span className="absolute top-[21px] left-0 whitespace-nowrap font-mono text-[10.5px] leading-none text-faint">
                      {span(a.lo, a.hi, usd, LEVELS[a.k].plus ? "+" : "")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-9 mb-[18px] rounded-r-md border-l-[3px] border-warn bg-warn/10 px-4 py-3.5 text-[14px] leading-relaxed text-body">
            Five in-house analysts cost about{" "}
            <strong className="font-semibold text-bright">{usd(IN_HOUSE)}</strong>{" "}
            a year in base pay alone. The top of this estimate is about{" "}
            <strong className="font-semibold text-bright">{pct}%</strong> of that.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={copy}
              className={`${BTN} bg-accent text-void hover:bg-accent-hi`}
            >
              Copy estimate
            </button>
            <button
              type="button"
              onClick={reset}
              className={`${BTN} border border-line text-bright hover:bg-surface-2`}
            >
              Reset example
            </button>
            <span role="status" className="font-mono text-[12px] text-faint">
              {toast}
            </span>
          </div>
          {fallback !== null && (
            <textarea
              ref={fallbackRef}
              readOnly
              aria-label="Estimate text"
              value={fallback}
              className="mt-2.5 min-h-[110px] w-full rounded-md border border-line/70 bg-void p-2 font-mono text-[12px] leading-normal text-body"
            />
          )}
        </div>
      </div>

      <details className="mt-[18px] text-[12.5px] leading-[1.6] text-faint">
        <summary className="cursor-pointer font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-faint">
          How the calculator works
        </summary>
        <p className="mt-2.5">
          Vendor tools use Huntress list prices with a 50-unit minimum per
          product. The other levels multiply your users by the per-user rates in
          this article, with a minimum monthly fee of $300 to $1,000 for very
          small teams.
        </p>
        <p className="mt-2.5">
          Healthcare and financial services add 20% to 40% at the Basic, Core and
          Advanced levels. Prepaid and multi-year contracts take 10% to 20% off,
          except for vendor tools. Extra response hours cost $150 to $500 each,
          and onboarding adds up to $10,000 in the first year.
        </p>
      </details>
    </section>
  );
}
