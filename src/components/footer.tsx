import Link from "next/link";
import { AtSign, Mail, MapPin, Phone } from "lucide-react";
import { nav, policies, site } from "@/lib/site";
import { Logo } from "./logo";

const Pending = () => <span className="text-plum-400">To be announced</span>;

export function Footer() {
  const { contact } = site;
  return (
    <footer className="relative mt-24 overflow-hidden bg-plum-900 pb-28 text-plum-100 lg:pb-10">
      <div className="container-page relative">
        <div className="grid gap-14 border-b border-white/10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo light />
            <p className="mt-8 max-w-sm font-display text-3xl leading-tight text-white">
              Your health. Your questions. <em>Personalised care.</em>
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-plum-400">Explore</h3>
              <ul className="mt-5 space-y-3">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="text-plum-100 transition-colors hover:text-white">{n.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-plum-400">Policies</h3>
              <ul className="mt-5 space-y-3">
                {policies.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/policies/${p.slug}`} className="text-plum-100 transition-colors hover:text-white">{p.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-plum-400">Contact</h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-sage-400" />{contact.phone ? <a href={`tel:${contact.phone}`} className="hover:text-white">{contact.phone}</a> : <Pending />}</li>
                <li className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-sage-400" />{contact.email ? <a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a> : <Pending />}</li>
                {contact.address && <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-sage-400" />{contact.address}</li>}
                {contact.instagram && <li className="flex gap-3"><AtSign className="mt-0.5 size-4 shrink-0 text-sage-400" /><a href={contact.instagram} className="hover:text-white">Instagram</a></li>}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-plum-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.longName}. All rights reserved.</p>
          <p className="max-w-xl sm:text-right">
            Information on this website is for general education and does not replace a personal consultation. Not an emergency service.
          </p>
        </div>
      </div>
    </footer>
  );
}
