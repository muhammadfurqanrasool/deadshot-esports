"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trophy, Calendar, Users, MapPin, ArrowRight } from "lucide-react";
import { TOURNAMENTS } from "@/data/arenaData";

export default function TournamentsPage() {
  const [filter, setFilter] = useState<"ALL" | "PC" | "Console">("ALL");

  const filtered =
    filter === "ALL"
      ? TOURNAMENTS
      : TOURNAMENTS.filter((t) => t.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header & Filter */}
      <div className="flex flex-col justify-between gap-6 border-b border-zinc-800 pb-8 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-bold tracking-[0.25em] text-[#e8192c] uppercase">
            Deadshot Competitive Circuit
          </span>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold text-white uppercase sm:text-5xl">
            Open Tournaments
          </h1>
          <p className="mt-2 max-w-2xl text-zinc-400">
            Register your squad or solo entry for upcoming LAN events at our DHA Phase 6 PC
            and Console Arenas.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex gap-2 rounded-lg border border-zinc-800 bg-[#111116] p-1">
          {(["ALL", "PC", "Console"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-md px-4 py-2 text-xs font-bold tracking-wider uppercase transition ${
                filter === tab
                  ? "bg-[#e8192c] text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {tab === "ALL" ? "All Events" : `${tab} Arena`}
            </button>
          ))}
        </div>
      </div>

      {/* Tournament Cards */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tourney) => (
          <div
            key={tourney.slug}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-[#111116] transition hover:border-[#e8192c]"
          >
            <div>
              <div className="relative h-52 w-full">
                <Image
                  src={tourney.bannerImage}
                  alt={tourney.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-transparent to-black/40" />
                <span className="absolute top-3 left-3 rounded bg-[#e8192c] px-3 py-1 text-xs font-bold uppercase text-white">
                  {tourney.status}
                </span>
                <span className="absolute top-3 right-3 rounded border border-zinc-700 bg-black/80 px-2.5 py-1 text-xs font-semibold text-zinc-200">
                  {tourney.slotsRemaining}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <span className="text-xs font-bold tracking-wider text-[#e8192c] uppercase">
                    {tourney.game} • {tourney.category} Arena
                  </span>
                  <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    {tourney.title}
                  </h2>
                </div>

                <div className="space-y-2 text-xs text-zinc-300">
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#e8192c]" />
                    {tourney.date}
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-[#e8192c]" />
                    {tourney.teamFormat}
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#e8192c]" />
                    <span>{tourney.location}</span>
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 rounded-lg border border-zinc-800 bg-zinc-950/80 p-3 text-xs">
                  <div>
                    <span className="block text-zinc-500 uppercase">Prize Pool</span>
                    <span className="font-bold text-white flex items-center gap-1 mt-0.5">
                      <Trophy className="h-3.5 w-3.5 text-[#e8192c]" />
                      {tourney.prizePool.split("+")[0]}
                    </span>
                  </div>
                  <div>
                    <span className="block text-zinc-500 uppercase">Entry Fee</span>
                    <span className="font-bold text-white block mt-0.5">
                      {tourney.entryFee}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 pb-6">
              <Link
                href={`/tournaments/${tourney.slug}`}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#e8192c] py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#c81425]"
              >
                View Details & Apply <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}