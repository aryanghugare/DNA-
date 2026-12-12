import { Suspense } from "react";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import clsx from "clsx";
import { CalendarHeart, Download, Inbox, LogOut, MessageCircle, Search, ShoppingBag, Sparkles, TrendingUp } from "lucide-react";
import { ENQUIRY_STATUSES, ENQUIRY_TYPES, enquiryStats, listEnquiries, type EnquiryStatus, type EnquiryType } from "@/lib/db";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";
import { logout } from "@/app/actions/admin";
import { Logo } from "@/components/logo";
import { EnquiryCard } from "./enquiry-card";

export default function AdminPage(props: PageProps<"/admin">) {
  return (
    <>
      <header className="sticky top-0 z-30 bg-white/90 shadow-[0_10px_30px_-22px_rgba(80,45,30,.3)] backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="hidden rounded-full bg-sage-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-sage-700 sm:inline">Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className="hidden rounded-full px-4 py-2 text-sm font-semibold text-plum-900 hover:text-sage-700 sm:block">View website</Link>
            <form action={logout}>
              <button className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-plum-900 ring-1 ring-plum-900/15 transition-colors hover:text-sage-700 hover:ring-sage-700">
                <LogOut className="size-4" /> Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10">
        <Suspense fallback={<DashboardSkeleton />}>
          <Dashboard searchParams={props.searchParams} />
        </Suspense>
      </main>
    </>
  );
}

const typeMeta: Record<EnquiryType, { label: string; icon: typeof Inbox }> = {
  consultation: { label: "Consultations", icon: CalendarHeart },
  purchase: { label: "Purchases", icon: ShoppingBag },
  general: { label: "Questions", icon: MessageCircle },
};

async function Dashboard({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  await connection(); // private, per-request page: the session check reads the current time
  if (!(await verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value))) redirect("/admin/login");

  const sp = await searchParams;
  const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;
  const type = ENQUIRY_TYPES.find((t) => t === str(sp.type));
  const status = ENQUIRY_STATUSES.find((s) => s === str(sp.status));
  const q = str(sp.q)?.slice(0, 80);

  const [stats, enquiries] = await Promise.all([enquiryStats(), listEnquiries({ type, status, q })]);

  const href = (patch: Partial<Record<"type" | "status" | "q", string | undefined>>) => {
    const next = new URLSearchParams();
    const merged = { type, status, q, ...patch };
    for (const [k, v] of Object.entries(merged)) if (v) next.set(k, v);
    const s = next.toString();
    return s ? `/admin?${s}` : "/admin";
  };
  const exportHref = `/api/admin/enquiries?${new URLSearchParams({ format: "csv", ...(type && { type }), ...(status && { status }), ...(q && { q }) })}`;

  return (
    <>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block border-b border-sage-700/60 pb-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-sage-700">Enquiries dashboard</span>
          <h1 className="mt-4 font-display text-5xl leading-[1.12] text-plum-900">Good to see you, Dr. Neha</h1>
          <p className="mt-3 max-w-xl text-ink-soft">
            Everything patients send from the website lands here. Open an enquiry, reply by WhatsApp or phone, then update its status so nothing is missed.
          </p>
        </div>
        <a href={exportHref} className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full bg-white px-5 text-sm font-semibold text-plum-900 ring-1 ring-plum-900/15 transition-colors hover:text-sage-700 hover:ring-sage-700 sm:self-auto">
          <Download className="size-4" /> Export CSV
        </a>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="New, awaiting reply" value={stats.new} icon={Sparkles} highlight />
        <Stat label="Last 7 days" value={stats.lastWeek} icon={TrendingUp} />
        <Stat label="Consultations" value={stats.byType.consultation} icon={CalendarHeart} />
        <Stat label="Purchase enquiries" value={stats.byType.purchase} icon={ShoppingBag} />
      </div>

      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <Chip href={href({ type: undefined })} active={!type}>All · {stats.total}</Chip>
          {ENQUIRY_TYPES.map((t) => (
            <Chip key={t} href={href({ type: t })} active={type === t}>
              {typeMeta[t].label} · {stats.byType[t]}
            </Chip>
          ))}
        </div>
        <form action="/admin" className="relative">
          {type && <input type="hidden" name="type" value={type} />}
          {status && <input type="hidden" name="status" value={status} />}
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-plum-400" />
          <input
            name="q"
            defaultValue={q}
            placeholder="Search name, phone, reference…"
            className="h-11 w-full rounded-full bg-white pl-11 pr-4 text-sm ring-1 ring-plum-200 focus:outline-none focus:ring-2 focus:ring-sage-700 lg:w-80"
          />
        </form>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Chip small href={href({ status: undefined })} active={!status}>Any status</Chip>
        {ENQUIRY_STATUSES.map((s) => (
          <Chip small key={s} href={href({ status: s })} active={status === s}>
            <span className="capitalize">{s}</span> · {stats.byStatus[s as EnquiryStatus]}
          </Chip>
        ))}
      </div>

      <div className="mt-8 space-y-3">
        {enquiries.length === 0 ? (
          <div className="flex flex-col items-center rounded-[20px] bg-white py-20 text-center shadow-soft">
            <span className="grid size-16 place-items-center rounded-full bg-sage-100"><Inbox className="size-7 text-sage-700" /></span>
            <p className="mt-5 font-display text-3xl text-plum-900">{stats.total === 0 ? "No enquiries yet" : "Nothing matches these filters"}</p>
            <p className="mt-2 max-w-sm text-sm text-ink-soft">
              {stats.total === 0 ? "New consultation, purchase and general enquiries from the website will appear here." : "Try a different filter or search term."}
            </p>
          </div>
        ) : (
          enquiries.map((e) => <EnquiryCard key={e.id} enquiry={e} />)
        )}
      </div>
    </>
  );
}

function Stat({ label, value, icon: Icon, highlight }: { label: string; value: number; icon: typeof Inbox; highlight?: boolean }) {
  return (
    <div className={clsx("rounded-[20px] p-5 sm:p-6", highlight ? "bg-sage-700 text-white shadow-[0_14px_30px_-14px_rgba(199,90,52,.6)]" : "bg-white shadow-soft")}>
      <Icon className={clsx("size-5", highlight ? "text-white/80" : "text-sage-700")} />
      <p className={clsx("mt-5 text-4xl font-semibold tabular-nums", highlight ? "text-white" : "text-plum-900")}>{value}</p>
      <p className={clsx("mt-1 text-sm", highlight ? "text-white/85" : "text-ink-soft")}>{label}</p>
    </div>
  );
}

function Chip({ href, active, children, small }: { href: string; active: boolean; children: React.ReactNode; small?: boolean }) {
  return (
    <Link
      href={href}
      className={clsx(
        "rounded-full font-semibold transition-colors",
        small ? "px-3.5 py-1.5 text-[13px]" : "px-4 py-2 text-sm",
        active ? "bg-sage-700 text-white" : "bg-white text-plum-900 ring-1 ring-plum-200 hover:ring-sage-700 hover:text-sage-700",
      )}
    >
      {children}
    </Link>
  );
}

function DashboardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-12 w-80 rounded-full bg-plum-100" />
      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => <div key={i} className="h-36 rounded-[20px] bg-white" />)}
      </div>
      <div className="mt-10 space-y-3">
        {[0, 1, 2].map((i) => <div key={i} className="h-28 rounded-[20px] bg-white" />)}
      </div>
    </div>
  );
}
