import Link from "next/link";
import { PHOTO_CREDITS, IMAGES } from "@/data/kb";

export const metadata = {
  title: "Photo credits — Happypot",
  description: "Sources for the preview photography used on the Happypot website.",
};

export default function CreditsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <p className="eyebrow">Attribution</p>
      <h1 className="mt-3 text-4xl leading-tight text-leaf-900 md:text-5xl">
        Photo credits
      </h1>
      <p className="mt-5 leading-relaxed text-muted">
        This site is a design preview. The photography is licensed stock imagery
        from Pexels contributors, used under the Pexels free-to-use licence. It
        is <strong className="text-ink">illustrative</strong>, not documentation
        of Happypot projects — real before/after project photos should replace
        it before launch.
      </p>

      <div className="mt-10 card-surface overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-leaf-50 text-xs font-bold tracking-widest text-leaf-700 uppercase">
            <tr>
              <th className="px-5 py-3">Used for</th>
              <th className="px-5 py-3">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-leaf-100">
            {PHOTO_CREDITS.map((c) => (
              <tr key={c.slot}>
                <td className="px-5 py-3 font-semibold text-leaf-900">
                  {IMAGES[c.slot]?.alt ?? c.slot}
                </td>
                <td className="px-5 py-3">
                  {c.pexels_page ? (
                    <a
                      href={c.pexels_page}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-leaf-700 underline underline-offset-2"
                    >
                      Pexels #{c.pexels_id} ↗
                    </a>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 rounded-2xl bg-clay-50 p-6">
        <p className="font-bold text-leaf-900">Typefaces</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          DM Sans and Fraunces are served locally from the site&apos;s own
          font files, both licensed under the SIL Open Font License.
        </p>
      </div>

      <Link
        href="/gallery"
        className="mt-8 inline-block rounded-full bg-leaf-700 px-6 py-3 font-bold text-white hover:bg-leaf-800"
      >
        Back to gallery
      </Link>
    </div>
  );
}
