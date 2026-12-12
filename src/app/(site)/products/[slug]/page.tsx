import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FlaskConical, Info, PackageCheck, ShieldAlert, Sprout } from "lucide-react";
import { getProduct, products } from "@/lib/site";
import { ButtonLink } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { ProductVisual } from "@/components/product-visual";
import { PurchaseSection } from "@/components/purchase-section";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: `${p.name} (${p.size})`, description: p.summary } : {};
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  // Read the slug inside Suspense so the route's shell can be shared across product links.
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: { params: PageProps<"/products/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const other = products.find((p) => p.slug !== product.slug)!;

  const sections = [
    {
      icon: FlaskConical,
      title: "Ingredients",
      content: (
        <ul className="divide-y divide-plum-100">
          {product.ingredients.map((i) => (
            <li key={i.name} className="flex items-center justify-between gap-4 py-3">
              <span className="font-semibold text-plum-900">{i.name}</span>
              <span className="text-sm text-ink-soft">{i.note}</span>
            </li>
          ))}
          <li className="pt-4 text-sm text-ink-soft">The final ingredient list and concentrations will be published here once confirmed.</li>
        </ul>
      ),
    },
    {
      icon: Sprout,
      title: "How to use",
      content: <p>Detailed directions for use will be added here after professional review. Until then, please ask us during your enquiry and we&apos;ll guide you personally.</p>,
    },
    {
      icon: ShieldAlert,
      title: "Precautions",
      content: <p>Patch-test guidance and any product-specific precautions will be added here after professional review. If you have sensitive skin or any scalp condition, please mention it in your enquiry.</p>,
    },
  ];

  return (
    <>
      <section className="container-page pt-32 sm:pt-40">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-plum-700 hover:text-plum-900">
          <ArrowLeft className="size-4" /> All products
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <ProductVisual product={product} large className="h-[460px] rounded-3xl sm:h-[600px]" />
          </Reveal>

          <div className="lg:col-span-5 lg:pt-6">
            <Reveal>
              <p className="text-sm font-medium text-sage-700">Avelyn hair care · {product.size}</p>
              <h1 className="mt-4 font-display text-5xl leading-[1.15] text-plum-900 sm:text-6xl">{product.name}</h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">{product.description}</p>
            </Reveal>

            {product.contents && (
              <Reveal delay={0.05} className="mt-8 grid grid-cols-2 gap-3">
                {product.contents.map((c) => (
                  <div key={c.name} className="rounded-2xl bg-white p-5 ring-1 ring-plum-900/10">
                    <PackageCheck className="size-5 text-sage-700" />
                    <p className="mt-3 font-semibold text-plum-900">{c.name}</p>
                    <p className="text-sm text-ink-soft">{c.size}</p>
                  </div>
                ))}
              </Reveal>
            )}

            <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-plum-100 px-6 py-5">
              <div>
                <p className="text-sm text-ink-soft">Price</p>
                <p className="mt-1 font-display text-2xl text-plum-900">Shared on enquiry</p>
              </div>
              <ButtonLink href="#enquire">Enquire to buy</ButtonLink>
            </Reveal>

            <Reveal delay={0.15} className="mt-8 space-y-3">
              {sections.map(({ icon: Icon, title, content }, i) => (
                <details key={title} open={i === 0} className="group rounded-2xl bg-white px-6 ring-1 ring-plum-900/10">
                  <summary className="flex cursor-pointer list-none items-center gap-3 py-5 [&::-webkit-details-marker]:hidden">
                    <Icon className="size-5 text-sage-700" />
                    <span className="flex-1 text-lg font-semibold text-plum-900">{title}</span>
                    <span className="text-2xl leading-none text-plum-400 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="pb-6 leading-relaxed text-ink-soft">{content}</div>
                </details>
              ))}
            </Reveal>

            <p className="mt-6 flex gap-2 text-xs leading-relaxed text-ink-soft">
              <Info className="size-4 shrink-0 text-plum-400" />
              <span>Avelyn is a cosmetic hair and scalp care product. It is not intended to diagnose, treat, cure or prevent any disease. See our{" "}
              <Link href="/policies/product-disclaimer" className="underline underline-offset-2">product disclaimer</Link>.</span>
            </p>
          </div>
        </div>
      </section>

      <div className="pt-24">
        <PurchaseSection defaultProduct={product.slug} />
      </div>

      <section className="container-page pt-24">
        <Link href={`/products/${other.slug}`} className="group flex items-center justify-between gap-6 border-y border-plum-900/10 py-8">
          <div>
            <p className="text-sm text-ink-soft">Also in the range</p>
            <p className="mt-1 font-display text-2xl text-plum-900 sm:text-3xl">{other.name} <span className="text-ink-soft">· {other.size}</span></p>
          </div>
          <ArrowRight className="size-6 shrink-0 text-plum-800 transition-transform duration-300 group-hover:translate-x-1.5" />
        </Link>
      </section>
    </>
  );
}
