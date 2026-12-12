import clsx from "clsx";
import type { Product } from "@/lib/site";
import { Bottle } from "./bottle";

export function ProductVisual({ product, className, large = false }: { product: Product; className?: string; large?: boolean }) {
  const duo = product.slug === "avelyn-hair-care-duo";
  return (
    <div
      className={clsx(
        "relative flex items-end justify-center overflow-hidden",
        product.tone === "sage" ? "bg-sage-100" : "bg-plum-100",
        className,
      )}
    >
      <div className={clsx("relative flex items-end", large ? "pb-12" : "pb-8")}>
        {duo ? (
          <>
            <Bottle className={clsx(large ? "h-80 sm:h-96" : "h-56")} />
            <Bottle label="Scalp Toner" variant="toner" className={clsx("-ml-6", large ? "h-[22rem] sm:h-[26rem]" : "h-60")} />
          </>
        ) : (
          <Bottle className={large ? "h-[22rem] sm:h-[26rem]" : "h-60"} />
        )}
      </div>
      <span className="absolute left-5 top-5 rounded-lg bg-white/80 px-2.5 py-1 text-xs text-ink-soft">
        Illustration · photos coming soon
      </span>
    </div>
  );
}
