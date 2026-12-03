import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import { POSTS, findPost } from "@/data/posts";
import { IMAGES } from "@/data/kb";

type Params = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const post = findPost(slug);
  return {
    title: post ? `${post.title} — Happypot` : "Journal — Happypot",
    description: post?.excerpt,
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();
  const img = IMAGES[post.imageSlot] ?? IMAGES.hero;

  return (
    <div>
      <div className="mx-auto max-w-3xl px-4 pt-12">
        <Link href="/blog" className="text-sm font-bold text-leaf-700">
          ← Back to journal
        </Link>
      </div>
      <article className="mx-auto max-w-3xl px-4 pb-16">
        <p className="mt-8 eyebrow">{post.readMinutes} min read · Bundelkhand care</p>
        <h1 className="mt-3 text-4xl leading-tight text-leaf-900 md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{post.excerpt}</p>
        <div className="group mt-8">
          <Photo
            src={img.src}
            alt={img.alt}
            priority
            className="h-72 w-full rounded-3xl shadow-lg md:h-96"
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        <div className="mt-10 space-y-9">
          {post.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl text-leaf-900">{s.heading}</h2>
              {s.paragraphs.map((para, i) => (
                <p key={i} className="mt-3 leading-[1.8] text-ink/85">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-leaf-100 bg-leaf-50 p-6">
          <p className="font-bold text-leaf-900">
            Want this checked against your plant and this month?
          </p>
          <p className="mt-1 text-sm text-muted">
            The AI Plant Doctor applies these same seasonal rules to your
            question.
          </p>
          <Link
            href="/plant-doctor"
            className="mt-4 inline-block rounded-full bg-leaf-700 px-6 py-2.5 font-bold text-white hover:bg-leaf-800"
          >
            Ask the Plant Doctor
          </Link>
        </div>
      </article>
    </div>
  );
}
