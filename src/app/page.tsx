import Link from "next/link";
import Image from "next/image";
import {
  Crosshair,
  Trophy,
  Cpu,
  MapPin,
  Clock,
  ExternalLink,
  Star,
  Monitor,
  Users,
  Coffee,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import {
  ARENA_LOCATIONS,
  RIG_SPECS,
  SERVICES,
  TESTIMONIALS,
  TOURNAMENTS,
} from "@/data/arenaData";

const iconMap: Record<string, React.ReactNode> = {
  Monitor: <Monitor className="h-6 w-6 text-[#e8192c]" />,
  Users: <Users className="h-6 w-6 text-[#e8192c]" />,
  Trophy: <Trophy className="h-6 w-6 text-[#e8192c]" />,
  Coffee: <Coffee className="h-6 w-6 text-[#e8192c]" />,
};

export default function HomePage() {
  return (
    <div className="grid-bg">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-zinc-800/80">
        {/* Gaming Zone Background Image + Dark Red Vignette */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=2000&q=80"
            alt="Deadshot Esports Arena Interior"
            fill
            priority
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/80 to-black/70" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(232,25,44,0.22),transparent_55%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:flex lg:items-center lg:justify-between lg:px-8 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e8192c]/40 bg-[#e8192c]/10 px-4 py-1.5 text-xs font-bold tracking-widest text-[#e8192c] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#e8192c] animate-pulse" />
              Karachi&apos;s Premier Esports Arena — DHA Phase 6
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight text-white uppercase sm:text-6xl lg:text-7xl leading-[1.05]">
              LOCK. AIM.{" "}
              <span className="text-[#e8192c] drop-shadow-[0_0_20px_rgba(232,25,44,0.5)]">
                GAME.
              </span>
            </h1>

            <p className="text-lg text-zinc-300 leading-relaxed sm:text-xl">
              Step into <strong className="text-white">Deadshot Esports Arena</strong>.
              Armed with RTX 4080 Super rigs, 360Hz ZOWIE/ROG displays, dedicated PS5 Pro
              Console lounges, and ultra-low ping fiber in the heart of DHA Phase 6.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/book"
                className="inline-flex items-center gap-2.5 rounded-md bg-[#e8192c] px-7 py-4 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-[#c81425] glow-red"
              >
                <Crosshair className="h-5 w-5" />
                Book Gaming Station
              </Link>
              <Link
                href="/tournaments"
                className="inline-flex items-center gap-2.5 rounded-md border border-zinc-700 bg-zinc-900/80 px-7 py-4 text-sm font-bold tracking-wider text-white uppercase transition hover:border-[#e8192c] hover:text-[#e8192c]"
              >
                <Trophy className="h-5 w-5 text-[#e8192c]" />
                View Tournaments
              </Link>
            </div>

            {/* Quick Telemetry Stats */}
            <div className="grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-6 max-w-lg">
              <div>
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  360<span className="text-[#e8192c]">Hz</span>
                </p>
                <p className="text-xs text-zinc-400 uppercase tracking-wider">Pro Monitors</p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  12<span className="text-[#e8192c]">ms</span>
                </p>
                <p className="text-xs text-zinc-400 uppercase tracking-wider">ME Server Ping</p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  42<span className="text-[#e8192c]">+</span>
                </p>
                <p className="text-xs text-zinc-400 uppercase tracking-wider">PC & PS5 Pods</p>
              </div>
            </div>
          </div>

          {/* Right Emblem Showcase */}
          <div className="mt-12 flex justify-center lg:mt-0">
            <div className="relative h-72 w-72 sm:h-88 sm:w-88 rounded-2xl border border-[#e8192c]/40 bg-black/80 p-4 glow-red">
              <Image
                src="/images/logo.png"
                alt="Deadshot Gaming Zone Emblem"
                fill
                className="object-contain p-3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORTED GAMES STRIP */}
      <section className="border-b border-zinc-800/80 bg-[#0b0b0f] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">
            <span className="flex items-center gap-2 text-[#e8192c]">
              <Wifi className="h-4 w-4" /> Pre-Installed & Tournament Ready:
            </span>
            <span>VALORANT</span>
            <span>COUNTER-STRIKE 2</span>
            <span>TEKKEN 8</span>
            <span>EA SPORTS FC 26</span>
            <span>DOTA 2</span>
            <span>WARZONE</span>
            <span>FORTNITE</span>
          </div>
        </div>
      </section>

      {/* COMPUTER & CONSOLE SPECS SECTION */}
      <section id="specs" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-[0.25em] text-[#e8192c] uppercase">
            Zero Bottlenecks • Pure Frame Rates
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold text-white uppercase sm:text-5xl">
            Hardware & Arena Specs
          </h2>
          <p className="mt-3 text-zinc-400">
            Every PC and Console station is maintained daily, backed by industrial UPS power so
            your ranked match never disconnects.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {RIG_SPECS.map((tier) => (
            <div
              key={tier.tier}
              className={`relative flex flex-col justify-between rounded-xl border p-7 transition ${
                tier.featured
                  ? "border-[#e8192c] bg-[#131015] glow-red"
                  : "border-zinc-800 bg-[#111115] hover:border-zinc-700"
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3 right-6 rounded-full bg-[#e8192c] px-3 py-0.5 text-[11px] font-bold tracking-wider text-white uppercase">
                  Most Popular for Squads
                </span>
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-widest text-[#e8192c] uppercase">
                    {tier.tag}
                  </span>
                  <Cpu className="h-5 w-5 text-zinc-500" />
                </div>

                <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white uppercase">
                  {tier.tier}
                </h3>

                <p className="mt-3 text-3xl font-extrabold text-white">
                  {tier.price}
                </p>

                <ul className="mt-6 space-y-3.5 border-t border-zinc-800/90 pt-6 text-sm">
                  {tier.specs.map((item) => (
                    <li key={item.label} className="flex flex-col">
                      <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        {item.label}
                      </span>
                      <span className="font-medium text-zinc-200">{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/book"
                className={`mt-8 block w-full rounded-md py-3 text-center text-xs font-bold tracking-widest uppercase transition ${
                  tier.featured
                    ? "bg-[#e8192c] text-white hover:bg-[#c81425]"
                    : "border border-zinc-700 bg-zinc-900 text-white hover:border-[#e8192c] hover:text-[#e8192c]"
                }`}
              >
                Reserve This Zone
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* SEPARATE LOCATIONS: PC ARENA VS CONSOLE ARENA */}
      <section
        id="locations"
        className="border-y border-zinc-800/80 bg-[#0a0a0e] py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold tracking-[0.25em] text-[#e8192c] uppercase">
              Two Dedicated Venues in DHA Phase 6
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold text-white uppercase sm:text-5xl">
              Arena Locations
            </h2>
            <p className="mt-3 text-zinc-400">
              Our PC Esports Arena and Console Lounge operate in two dedicated DHA Phase 6
              venues to ensure tournament-grade acoustics and maximum comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {ARENA_LOCATIONS.map((loc) => (
              <div
                key={loc.id}
                className="overflow-hidden rounded-xl border border-zinc-800 bg-[#111116]"
              >
                <div className="p-7 space-y-4">
                  <span className="inline-block rounded bg-[#e8192c]/15 border border-[#e8192c]/40 px-3 py-1 text-xs font-bold tracking-widest text-[#e8192c] uppercase">
                    {loc.badge}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white uppercase">
                    {loc.title}
                  </h3>

                  <div className="space-y-2.5 text-sm text-zinc-300">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="h-4 w-4 shrink-0 text-[#e8192c] mt-1" />
                      <span>{loc.address}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-[#e8192c]" />
                      <span>{loc.hours}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#e8192c]" />
                      <span>{loc.stations}</span>
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={loc.directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase hover:border-[#e8192c] hover:text-[#e8192c]"
                    >
                      Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <Link
                      href="/book"
                      className="inline-flex items-center gap-2 rounded-md bg-[#e8192c] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#c81425]"
                    >
                      Book Here
                    </Link>
                  </div>
                </div>

                {/* Embedded Google Map */}
                <div className="h-56 w-full border-t border-zinc-800 bg-zinc-950">
                  <iframe
                    src={loc.mapEmbedUrl}
                    title={loc.title}
                    className="h-full w-full grayscale invert contrast-125 opacity-85"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-xs font-bold tracking-[0.25em] text-[#e8192c] uppercase">
            Beyond Casual Play
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold text-white uppercase">
            Arena Services
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-zinc-800 bg-[#111116] p-6 transition hover:border-[#e8192c]/60"
            >
              <div className="mb-4 inline-flex rounded-lg border border-[#e8192c]/30 bg-[#e8192c]/10 p-3">
                {iconMap[service.icon]}
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white uppercase">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* UPCOMING TOURNAMENTS PREVIEW */}
      <section className="border-y border-zinc-800/80 bg-[#0b0b0f] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-12">
            <div>
              <span className="text-xs font-bold tracking-[0.25em] text-[#e8192c] uppercase">
                Compete For Glory & Cash
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold text-white uppercase">
                Featured Tournaments
              </h2>
            </div>
            <Link
              href="/tournaments"
              className="text-sm font-bold tracking-wider text-[#e8192c] uppercase hover:underline"
            >
              View All Tournaments →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TOURNAMENTS.map((tourney) => (
              <Link
                key={tourney.slug}
                href={`/tournaments/${tourney.slug}`}
                className="group overflow-hidden rounded-xl border border-zinc-800 bg-[#121217] transition hover:border-[#e8192c]"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={tourney.bannerImage}
                    alt={tourney.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded bg-[#e8192c] px-2.5 py-1 text-[11px] font-bold uppercase text-white">
                    {tourney.status}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-xs font-bold text-[#e8192c] uppercase">
                    {tourney.game} • {tourney.category} Arena
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white group-hover:text-[#e8192c] transition">
                    {tourney.title}
                  </h3>
                  <p className="text-xs text-zinc-400">{tourney.date}</p>
                  <div className="pt-3 flex items-center justify-between border-t border-zinc-800 text-xs">
                    <span className="text-zinc-300 font-semibold">
                      Prize: {tourney.prizePool.split("+")[0]}
                    </span>
                    <span className="text-[#e8192c] font-bold uppercase">Details →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-[0.25em] text-[#e8192c] uppercase">
            Verified Karachi Gamers
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold text-white uppercase">
            Player Testimonials
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-zinc-800 bg-[#111116] p-6 space-y-4"
            >
              <div className="flex gap-1 text-[#e8192c]">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#e8192c]" />
                ))}
              </div>
              <p className="text-sm italic leading-relaxed text-zinc-300">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="border-t border-zinc-800/80 pt-3">
                <p className="font-bold text-white text-sm">{item.name}</p>
                <p className="text-xs text-zinc-500">{item.handle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}