import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { isStaffRole } from "@/lib/permissions";
import { getServerDictionary } from "@/i18n/server";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { t } = await getServerDictionary();
  return { title: t.account.title };
}

export default async function AccountPage() {
  const session = await getSession();
  if (!session?.user) redirect("/login?callbackUrl=/account");
  const { t } = await getServerDictionary();

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { items: true },
  });

  const tiles = [
    { href: "/account/orders", title: t.account.orders, desc: t.account.ordersDesc },
    { href: "/account/downloads", title: t.account.downloads, desc: t.account.downloadsDesc },
    { href: "/account/wishlist", title: t.nav.wishlist, desc: t.account.wishlistDesc },
    { href: "/account/profile", title: t.account.profile, desc: t.account.profileDesc },
    { href: "/account/password", title: t.account.password, desc: t.account.passwordDesc },
    { href: "/catalog", title: t.nav.catalog, desc: t.account.catalogDesc },
  ];

  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="section-title">{t.account.title}</h1>
      <p className="mt-2 text-ink-500">
        {t.account.hello}, {session.user.name || session.user.email}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-2xl border border-ink-100 bg-white p-5 transition hover:border-brand-200 hover:shadow-sm"
          >
            <p className="font-semibold text-ink-900">{item.title}</p>
            <p className="mt-1 text-sm text-ink-500">{item.desc}</p>
          </Link>
        ))}
      </div>

      {isStaffRole(session.user.role) && (
        <Link href="/admin" className="btn-accent mt-6 inline-flex">
          {t.account.openAdmin}
        </Link>
      )}

      <h2 className="mt-12 font-display text-xl font-semibold">{t.account.recentOrders}</h2>
      <div className="mt-4 space-y-3">
        {orders.map((o) => (
          <div
            key={o.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ink-100 bg-white px-5 py-4"
          >
            <div>
              <p className="font-medium">{o.orderNumber}</p>
              <p className="text-sm text-ink-500">
                {o.items.length} · {o.status}
              </p>
            </div>
            <p className="font-semibold">{formatPrice(o.total, o.currency)}</p>
          </div>
        ))}
        {orders.length === 0 && <p className="text-sm text-ink-500">{t.account.noOrders}</p>}
      </div>
    </div>
  );
}
