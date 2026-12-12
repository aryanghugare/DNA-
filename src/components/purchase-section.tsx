import { Info } from "lucide-react";
import { Eyebrow } from "./ui";
import { PurchaseForm } from "./forms/purchase-form";

export function PurchaseSection({ defaultProduct }: { defaultProduct?: string }) {
  return (
    <section id="enquire" className="scroll-mt-28 bg-plum-100 py-24 sm:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Purchase enquiry</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.15] text-plum-900 sm:text-5xl">Interested in purchasing?</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Submit an enquiry for the product you&apos;re interested in. We&apos;ll confirm availability, final price, delivery charges, payment method and estimated delivery time.
          </p>
          <div className="mt-8 flex gap-3 border-l-2 border-plum-700 pl-4 text-sm leading-relaxed text-ink-soft">
            <Info className="mt-0.5 size-4 shrink-0 text-plum-700" />
            Your order is considered confirmed only after availability, price, delivery and payment details are agreed.
          </div>
        </div>
        <div className="rounded-3xl bg-white p-6 ring-1 ring-plum-900/10 sm:p-10 lg:col-span-7">
          <PurchaseForm defaultProduct={defaultProduct} />
        </div>
      </div>
    </section>
  );
}
