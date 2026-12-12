import type { Metadata } from "next";
import { Suspense } from "react";
import { MessageCircle } from "lucide-react";
import { emergencyNote, site } from "@/lib/site";
import { PageHero } from "@/components/ui";
import { EnquiryTabs, EnquiryTabsFallback } from "@/components/forms/enquiry-tabs";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book an online consultation, enquire about Avelyn products, or ask a general question.",
};

export default function ContactPage() {
  const { contact } = site;
  const rows = [
    { label: "Phone / WhatsApp", value: contact.phone, href: contact.phone ? `tel:${contact.phone}` : undefined },
    { label: "Email", value: contact.email, href: contact.email ? `mailto:${contact.email}` : undefined },
    ...(contact.address ? [{ label: "Address", value: contact.address, href: undefined }] : []),
    ...(contact.instagram ? [{ label: "Instagram", value: "Follow on Instagram", href: contact.instagram }] : []),
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        body="Choose what you'd like to do and fill in a few details. Every message is answered personally."
      />

      <section className="container-page grid gap-10 pb-8 lg:grid-cols-12 lg:gap-14">
        {/* The form comes first: it's why people are here */}
        <div className="lg:col-span-8">
          <Suspense fallback={<EnquiryTabsFallback />}>
            <EnquiryTabs />
          </Suspense>
        </div>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-700">Contact details</h2>
            <dl className="mt-4 divide-y divide-plum-900/10 border-y border-plum-900/10">
              <div className="py-4">
                <dt className="text-sm text-ink-soft">Contact person</dt>
                <dd className="mt-0.5 font-semibold text-plum-900">{site.doctor.name}</dd>
              </div>
              {rows.map(({ label, value, href }) => (
                <div key={label} className="py-4">
                  <dt className="text-sm text-ink-soft">{label}</dt>
                  <dd className="mt-0.5 font-semibold text-plum-900">
                    {value ? (href ? <a href={href} className="hover:underline">{value}</a> : value) : <span className="font-normal text-ink-soft">To be announced</span>}
                  </dd>
                </div>
              ))}
            </dl>
            {contact.whatsapp && (
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] font-semibold text-white"
              >
                <MessageCircle className="size-5" /> Chat on WhatsApp
              </a>
            )}
            <p className="mt-6 text-sm leading-relaxed text-ink-soft">Consultations are by prior appointment only.</p>
            <p className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm leading-relaxed text-amber-900 ring-1 ring-amber-200/80">{emergencyNote}</p>
          </div>
        </aside>
      </section>
    </>
  );
}
