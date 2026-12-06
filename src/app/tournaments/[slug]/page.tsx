import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Banknote,
  Trophy,
  CheckCircle,
  ShieldAlert,
  HelpCircle,
  Camera,
  Video,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";
import { TOURNAMENTS, WHATSAPP_NUMBER } from "@/data/arenaData";

export function generateStaticParams() {
  return TOURNAMENTS.map((t) => ({ slug: t.slug }));
}

export default async function SingleTournamentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tournament = TOURNAMENTS.find((t) => t.slug === slug);

  if (!tournament) {
    notFound();
  }

  const whatsappRegisterUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Deadshot Esports! I want to register for "${tournament.title}" (${tournament.game}).`
  )}`;

  return (
    <div className="pb-20">
      {/* Banner Header */}
      <div className="relative h-80 sm:h-96 w-full border-b border-zinc-800">
        <Image
          src={tournament.bannerImage}
          alt={tournament.title}
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/70 to-black/50" />

        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-10 sm:px-6 lg:px-8">
          <Link
            href="/tournaments"
            className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-[#e8192c]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to All Tournaments
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded bg-[#e8192c] px-3 py-1 text-xs font-bold uppercase text-white">
              {tournament.status}
            </span>
            <span className="rounded border border-zinc-700 bg-black/70 px-3 py-1 text-xs font-semibold text-zinc-300">
              {tournament.game} • {tournament.category} Arena
            </span>
          </div>

          <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-white uppercase sm:text-5xl">
            {tournament.title}
          </h1>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          {/* Left 2 Columns: Details, Procedure, Rules, FAQs */}
          <div className="lg:col-span-2 space-y-10">
            {/* Overview */}
            <section className="rounded-xl border border-zinc-800 bg-[#111116] p-7 space-y-4">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white uppercase">
                Tournament Overview
              </h2>
              <p className="text-zinc-300 leading-relaxed">{tournament.description}</p>
            </section>

            {/* Registration Procedure */}
            <section className="rounded-xl border border-zinc-800 bg-[#111116] p-7 space-y-5">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white uppercase flex items-center gap-2.5">
                <CheckCircle className="h-6 w-6 text-[#e8192c]" />
                Registration Procedure
              </h2>
              <ol className="space-y-4">
                {tournament.procedure.map((step, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e8192c] text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <p className="text-sm text-zinc-300 leading-relaxed pt-0.5">{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Official Rules */}
            <section className="rounded-xl border border-zinc-800 bg-[#111116] p-7 space-y-5">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white uppercase flex items-center gap-2.5">
                <ShieldAlert className="h-6 w-6 text-[#e8192c]" />
                Official Rules & Regulations
              </h2>
              <ul className="space-y-3 text-sm text-zinc-300">
                {tournament.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e8192c]" />
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* FAQs */}
            <section className="rounded-xl border border-zinc-800 bg-[#111116] p-7 space-y-5">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white uppercase flex items-center gap-2.5">
                <HelpCircle className="h-6 w-6 text-[#e8192c]" />
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {tournament.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-zinc-800/90 bg-zinc-950/70 p-4"
                  >
                    <h3 className="font-bold text-white text-sm">{faq.question}</h3>
                    <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar: Key Specs, Apply CTA, Social Handles */}
          <aside className="space-y-6">
            <div className="rounded-xl border border-[#e8192c]/50 bg-[#131015] p-6 space-y-5">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white uppercase">
                Event Intel
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Trophy className="h-5 w-5 shrink-0 text-[#e8192c]" />
                  <div>
                    <span className="block text-xs text-zinc-400 uppercase">Prize Pool</span>
                    <span className="font-bold text-white">{tournament.prizePool}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Banknote className="h-5 w-5 shrink-0 text-[#e8192c]" />
                  <div>
                    <span className="block text-xs text-zinc-400 uppercase">Entry Fee</span>
                    <span className="font-bold text-white">{tournament.entryFee}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 shrink-0 text-[#e8192c]" />
                  <div>
                    <span className="block text-xs text-zinc-400 uppercase">
                      Max Team Members Allowed
                    </span>
                    <span className="font-bold text-white">
                      {tournament.maxTeamMembers}{" "}
                      {tournament.maxTeamMembers === 1 ? "Player" : "Members"} (
                      {tournament.teamFormat})
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 shrink-0 text-[#e8192c]" />
                  <div>
                    <span className="block text-xs text-zinc-400 uppercase">Date</span>
                    <span className="font-semibold text-zinc-200">{tournament.date}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-[#e8192c]" />
                  <div>
                    <span className="block text-xs text-zinc-400 uppercase">Timing</span>
                    <span className="font-semibold text-zinc-200">{tournament.timing}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[#e8192c]" />
                  <div>
                    <span className="block text-xs text-zinc-400 uppercase">Venue</span>
                    <span className="font-semibold text-zinc-200">
                      {tournament.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <a
                  href={whatsappRegisterUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#e8192c] py-3.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#c81425] glow-red"
                >
                  <MessageCircle className="h-4 w-4" />
                  Apply via WhatsApp
                </a>
                <Link
                  href="/book"
                  className="block w-full rounded-md border border-zinc-700 bg-zinc-900 py-3 text-center text-xs font-bold tracking-wider text-zinc-200 uppercase hover:border-[#e8192c]"
                >
                  Book Practice Scrims
                </Link>
              </div>
            </div>

            {/* Official Socials Handle Card */}
            <div className="space-y-2.5 text-sm">
                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-zinc-200 hover:border-[#e8192c]"
                    >
                        <span className="flex items-center gap-2">
                        <Camera className="h-4 w-4 text-[#e8192c]" />
                        @deadshotesports.pk
                        </span>
                        <span className="text-xs text-zinc-500">Instagram</span>
                    </a>
                    <a
                        href="https://youtube.com"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-zinc-200 hover:border-[#e8192c]"
                    >
                        <span className="flex items-center gap-2">
                        <Video className="h-4 w-4 text-[#e8192c]" />
                        Deadshot Arena Live
                        </span>
                        <span className="text-xs text-zinc-500">YouTube</span>
                    </a>
                    </div>
          </aside>
        </div>
      </div>
    </div>
  );
}