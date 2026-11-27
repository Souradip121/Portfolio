// Live revenue for reeldrop from TrustMRR, refreshed at most once an hour.
// With TRUSTMRR_API_KEY set (server-side only) it uses the official API;
// otherwise it reads the public Markdown profile. Any failure returns null,
// and the page falls back to DATA.reeldrop.fallbackMrr.

const SLUG = "reeldrop";
const REVALIDATE = 3600;

export type Mrr = {
  mrr: number;
  growth30d: string | null;
  subscriptions: number | null;
};

const num = (s?: string) => (s ? Number(s.replace(/,/g, "")) : NaN);

async function fromApi(key: string): Promise<Mrr | null> {
  const res = await fetch(`https://trustmrr.com/api/v1/startups/${SLUG}`, {
    headers: { Authorization: `Bearer ${key}` },
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) return null;
  const { data } = await res.json();
  const cents = data?.revenue?.mrr;
  if (typeof cents !== "number") return null;
  const g = data?.growthMRR30d;
  return {
    mrr: Math.round(cents / 100),
    growth30d: typeof g === "number" ? `${g > 0 ? "+" : ""}${g}%` : null,
    subscriptions: data?.activeSubscriptions ?? null,
  };
}

async function fromMarkdown(): Promise<Mrr | null> {
  const res = await fetch(`https://trustmrr.com/startup/${SLUG}.md`, {
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) return null;
  const md = await res.text();
  const mrr = num(md.match(/Current MRR:\s*\$([\d,.]+)/)?.[1]);
  if (!Number.isFinite(mrr) || mrr <= 0) return null;
  const subs = num(md.match(/Current active subscriptions:\s*([\d,]+)/)?.[1]);
  return {
    mrr: Math.round(mrr),
    growth30d: md.match(/Last 30 days MRR growth:\s*([+-]?[\d.]+%)/)?.[1] ?? null,
    subscriptions: Number.isFinite(subs) ? subs : null,
  };
}

export async function getReeldropMrr(): Promise<Mrr | null> {
  try {
    const key = process.env.TRUSTMRR_API_KEY;
    return (key && (await fromApi(key))) || (await fromMarkdown());
  } catch {
    return null;
  }
}
