import type { Metadata } from "next";
import Link from "next/link";
import { products, purchaseSteps } from "@/lib/site";
import { ButtonLink, PageHero, TextLink } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { ProductVisual } from "@/components/product-visual";
import { PurchaseSection } from "@/components/purchase-section";

export const metadata: Metadata = {
  title: "Products: Avelyn Hair Care",
  description: "Avelyn hair and scalp care, developed under Dr. Neha's product concept. View ingredients and send a purchase enquiry.",
};

const compare = [
  { label: "What's inside", oil: "Hair Oil", duo: "Hair Oil + Scalp Toner" },
  { label: "Size", oil: "30 ml", duo: "30 ml + 30 ml" },
  { label: "Routine", oil: "One step: hair and scalp oil", duo: "Two steps: oil and scalp toner" },
  { label: "Price", oil: "Shared on enquiry", duo: "Shared on enquiry" },
];

export default function ProductsPage() {
  const [oil, duo] = products;
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Avelyn hair care"
        body="A hair and scalp care range developed under Dr. Neha's product concept. Every ingredient is listed openly, so you know exactly what you're choosing."
      />

      {/* Products as alternating rows: image one side, the facts the other */}
      <section className="container-page space-y-16 sm:space-y-24">
        {products.map((p, i) => (
          <Reveal key={p.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <Link href={`/products/${p.slug}`} className={`group block overflow-hidden rounded-3xl lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
              <ProductVisual product={p} className="h-[340px] transition-transform duration-700 group-hover:scale-[1.02] sm:h-[420px]" />
            </Link>
            <div className="lg:col-span-5 lg:col-start-auto">
              <p className="text-sm font-medium text-sage-700">{p.size}</p>
              <h2 className="mt-2 font-display text-4xl text-plum-900">{p.name}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{p.summary}</p>
              <p className="mt-6 text-sm text-ink-soft">
                <span className="font-semibold text-plum-900">Ingredients: </span>
                {p.ingredients.map((x) => x.name).join(", ")}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <ButtonLink href={`/contact?type=purchase&product=${p.slug}`}>Enquire to buy</ButtonLink>
                <TextLink href={`/products/${p.slug}`}>View details</TextLink>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Helps people choose without reading everything */}
      <section className="container-page pt-24 sm:pt-32">
        <Reveal>
          <h2 className="font-display text-3xl text-plum-900 sm:text-4xl">Which one is right for me?</h2>
          <p className="mt-3 text-ink-soft">Not sure? Ask in your enquiry and we&apos;ll help you choose.</p>
          <div className="mt-8 overflow-x-auto rounded-3xl bg-white ring-1 ring-plum-900/10">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr className="border-b border-plum-900/10 text-sm">
                  <th className="w-1/4 px-6 py-4 font-medium text-ink-soft" />
                  <th className="px-6 py-4 font-semibold text-plum-900"><Link href={`/products/${oil.slug}`} className="hover:underline">{oil.name}</Link></th>
                  <th className="px-6 py-4 font-semibold text-plum-900"><Link href={`/products/${duo.slug}`} className="hover:underline">{duo.name}</Link></th>
                </tr>
              </thead>
              <tbody>
                {compare.map((r) => (
                  <tr key={r.label} className="border-b border-plum-900/10 last:border-0">
                    <th scope="row" className="px-6 py-4 text-sm font-medium text-ink-soft">{r.label}</th>
                    <td className="px-6 py-4 text-plum-900">{r.oil}</td>
                    <td className="px-6 py-4 text-plum-900">{r.duo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* Ordering: one compact line of steps */}
      <section className="container-page py-24 sm:py-32">
        <Reveal>
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-700">How ordering works</h2>
          <ol className="mt-6 grid gap-6 border-t border-plum-900/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {purchaseSteps.map((s, i) => (
              <li key={s.title}>
                <p className="text-sm text-ink-soft">{i + 1}.</p>
                <h3 className="mt-1 font-semibold text-plum-900">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-ink-soft">No payment is taken on this website. You pay only after every detail is confirmed with you.</p>
        </Reveal>
      </section>

      <PurchaseSection />
    </>
  );
}
