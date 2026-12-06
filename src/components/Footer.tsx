import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock, Camera, Video, MessageSquare } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/arenaData";
import { cacheLife } from "next/cache";
export default function Footer() {

async function CopyrightYear() {
  "use cache";
  cacheLife("max");
  return <>{new Date().getFullYear()}</>;
}
  return (
    <footer className="border-t border-zinc-800/90 bg-[#060608] text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-lg border border-[#e8192c]/50 bg-black">
                <Image
                  src="/images/logo.png"
                  alt="Deadshot Esports Arena"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white uppercase">
                  DEADSHOT <span className="text-[#e8192c]">ARENA</span>
                </h3>
                <p className="text-xs font-bold tracking-[0.25em] text-[#e8192c] uppercase">
                  Lock.Aim.Game
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-zinc-400">
              Karachi&apos;s Premier Esports Arena in DHA Phase 6. Built for competitive
              precision, 360Hz PC scrims, next-gen console battles, and LAN tournaments.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="rounded-md border border-zinc-800 bg-zinc-900/70 p-2.5 text-zinc-300 transition hover:border-[#e8192c] hover:text-[#e8192c]"
                    >
                    <Camera className="h-4 w-4" />
                    </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="rounded-md border border-zinc-800 bg-zinc-900/70 p-2.5 text-zinc-300 transition hover:border-[#e8192c] hover:text-[#e8192c]"
                >
                <Video className="h-4 w-4" />
                </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="rounded-md border border-zinc-800 bg-zinc-900/70 p-2.5 text-zinc-300 transition hover:border-[#e8192c] hover:text-[#e8192c]"
              >
                <MessageSquare className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-[family-name:var(--font-display)] text-base font-bold tracking-wider text-white uppercase">
              Arena Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-[#e8192c] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#specs" className="hover:text-[#e8192c] transition">
                  Hardware & Rig Specs
                </Link>
              </li>
              <li>
                <Link href="/#locations" className="hover:text-[#e8192c] transition">
                  PC & Console Locations
                </Link>
              </li>
              <li>
                <Link href="/tournaments" className="hover:text-[#e8192c] transition">
                  Active Tournaments
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-[#e8192c] transition">
                  Book a Station
                </Link>
              </li>
            </ul>
          </div>

          {/* PC Arena Location */}
          <div>
            <h4 className="font-[family-name:var(--font-display)] text-base font-bold tracking-wider text-white uppercase">
              PC Esports Arena
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#e8192c] mt-1" />
                <span>2nd Floor, Plot 14-C, Bukhari Commercial Lane 8, DHA Phase 6, Karachi</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#e8192c]" />
                <span>2:00 PM – 4:00 AM Daily</span>
              </li>
            </ul>
          </div>

          {/* Console Arena Location */}
          <div>
            <h4 className="font-[family-name:var(--font-display)] text-base font-bold tracking-wider text-white uppercase">
              Console Arena Lounge
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#e8192c] mt-1" />
                <span>Mezzanine Floor, 28-C, Ittehad Commercial Lane 4, DHA Phase 6, Karachi</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#e8192c]" />
                <span>+92 300 1234567</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {CopyrightYear()} Deadshot Esports Arena Karachi. All rights reserved.</p>
          <p className="font-semibold tracking-widest text-zinc-400 uppercase">
            DHA PHASE 6 • LOCK.AIM.GAME
          </p>
        </div>
      </div>
    </footer>
  );
}