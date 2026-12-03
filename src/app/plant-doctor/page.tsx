"use client";

import { useState } from "react";
import Link from "next/link";
import { answerQuestion } from "@/lib/doctor";
import { useCurrentMonth } from "@/lib/useCurrentMonth";
import { PLANTS, SEASONS, IMAGES, SERVICE_CTA } from "@/data/kb";
import Photo from "@/components/Photo";

const SUGGESTIONS = [
  "Can I repot my spider plant in May?",
  "Why are my spider plant tips brown?",
  "Which plant survives a hot Jhansi balcony?",
  "How often do I water snake plant in winter?",
  "My dracaena leaf tips are browning.",
  "I want a fiddle leaf fig for my living room.",
];

const MONTHS = [
  [5, "May"],
  [8, "Aug"],
  [10, "Oct"],
  [1, "Jan"],
] as const;

export default function PlantDoctorPage() {
  const [query, setQuery] = useState("");
  const currentMonth = useCurrentMonth();
  const [override, setOverride] = useState<number | null>(null);
  const month = override ?? currentMonth;
  const [answer, setAnswer] = useState<string | null>(null);

  const ask = (q: string) => {
    setQuery(q);
    setAnswer(answerQuestion(q, month));
  };

  return (
    <div>
      {/* Masthead */}
      <section className="relative isolate overflow-hidden">
        <Photo
          src={IMAGES.blog_water.src}
          alt={IMAGES.blog_water.alt}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-leaf-900/95 to-leaf-900/70" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="eyebrow text-leaf-200">Free to try</p>
          <h1 className="mt-4 max-w-2xl text-4xl leading-tight text-white md:text-6xl">
            AI Plant Doctor
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-leaf-50">
            General plant knowledge, filtered through Bundelkhand seasons. Ask
            about watering, repotting, brown leaves, or which plant survives a
            Jhansi May.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="card-surface p-6 md:p-8">
          <label className="text-sm font-bold text-leaf-900">
            Simulate a month (to test how the seasonal rules change)
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {MONTHS.map(([m, label]) => (
              <button
                key={m}
                onClick={() => setOverride(m)}
                className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                  month === m
                    ? "bg-leaf-700 text-white"
                    : "bg-leaf-50 text-leaf-800 hover:bg-leaf-100"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            rows={3}
            placeholder="Describe your plant problem…"
            className="mt-5 w-full rounded-xl border border-leaf-200 bg-paper p-4 text-ink outline-none focus:ring-2 focus:ring-leaf-500"
          />
          <button
            onClick={() => ask(query)}
            disabled={!query.trim()}
            className="mt-3 rounded-full bg-leaf-700 px-7 py-3 font-bold text-white hover:bg-leaf-800 disabled:opacity-40"
          >
            Diagnose
          </button>
        </div>

        {answer && (
          <div className="mt-6 whitespace-pre-wrap rounded-2xl border border-leaf-100 bg-white p-6 leading-relaxed text-ink shadow-sm md:p-8">
            {answer}
          </div>
        )}

        <p className="mt-10 eyebrow">Try one</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => ask(s)}
              className="rounded-full bg-white px-4 py-2 text-left text-sm font-semibold text-leaf-800 ring-1 ring-leaf-100 hover:bg-leaf-50"
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mt-12">
          <p className="eyebrow">What it knows</p>
          <h2 className="mt-3 text-2xl text-leaf-900">
            Built on a regional knowledge base
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="card-surface p-5">
              <p className="font-bold text-leaf-900">{SEASONS.length} seasons</p>
              <p className="mt-1 text-sm text-muted">
                Each with watering rules, banned actions and seasonal alerts.
              </p>
            </div>
            <div className="card-surface p-5">
              <p className="font-bold text-leaf-900">{PLANTS.length} plants</p>
              <p className="mt-1 text-sm text-muted">
                May-hardiness ratings and region-specific care notes.
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {PLANTS.map((p) => (
              <span
                key={p.id}
                className="rounded-full bg-white px-3 py-1 text-sm text-leaf-800 capitalize ring-1 ring-leaf-100"
              >
                {p.names[0]} {"★".repeat(p.may_rating)}
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            When a problem needs hands on site, the assistant recommends{" "}
            <Link href="/services" className="font-bold text-leaf-700 underline">
              {SERVICE_CTA.mali_on_door}
            </Link>{" "}
            instead of guessing.
          </p>
          <p className="mt-3 text-xs text-muted">
            This is the rule-based v1. Photo upload and full conversational AI
            are the next iteration.
          </p>
        </div>
      </div>
    </div>
  );
}
