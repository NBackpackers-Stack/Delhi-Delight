import BlogImage from "@/components/custom/BlogImage";
import {
    type BlogPost,
    formatBlogDate,
    getBlogById,
    getBlogExcerpt,
    getBlogs,
    parseBlogContent,
} from "@/libs/blogs";
import { pageMetadata } from "@/libs/seo";
import { ArrowDown, ArrowLeft, ArrowUpRight, Calendar, User } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createHash } from "node:crypto";
import { cache } from "react";

type BlogPageProps = { params: Promise<{ id: string }> };

const loadBlog = cache(getBlogById);

function withContentKeys<T>(items: readonly T[]) {
    const occurrences = new Map<string, number>();

    return items.map((item) => {
        const signature = createHash("sha256").update(JSON.stringify(item)).digest("base64url");
        const occurrence = (occurrences.get(signature) ?? 0) + 1;
        occurrences.set(signature, occurrence);
        return { item, key: `${signature}-${occurrence}` };
    });
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: BlogPageProps) {
    const { id } = await params;

    try {
        const blog = await loadBlog(id);
        if (!blog) return {};

        return pageMetadata(`/blogs/blog/${blog.blog_id}`, blog.title, getBlogExcerpt(blog.content, 160));
    } catch {
        return {};
    }
}

export default async function BlogPage({ params }: BlogPageProps) {
    const { id } = await params;
    let blog: BlogPost | null = null;
    let loadFailed = false;

    try {
        blog = await loadBlog(id);
    } catch (error) {
        console.error(`Failed to fetch blog "${id}":`, error);
        loadFailed = true;
    }

    if (loadFailed) {
        return (
            <main className="bg-[#f8f7ef] text-[#16382d]">
                <div className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8 md:pt-40 lg:px-12 lg:pb-28">
                    <Link
                        href="/blogs"
                        className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#c4d1c3] px-4 py-2 text-sm font-bold transition-colors hover:bg-[#e6eedf] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00703C]"
                    >
                        <ArrowLeft aria-hidden="true" size={17} /> Back to blogs
                    </Link>
                    <section className="rounded-[1.75rem] border border-[#d1dacb] bg-[#fffef9] px-7 py-12 text-center sm:px-10 sm:py-16">
                        <p className="text-lg text-[#465b51]">
                            We could not load this article right now. Please check back shortly.
                        </p>
                    </section>
                </div>
            </main>
        );
    }

    if (!blog) notFound();

    let otherPosts: BlogPost[] = [];
    try {
        const allBlogs = await getBlogs();
        otherPosts = allBlogs.filter((post) => post.blog_id !== blog.blog_id);
    } catch (error) {
        console.error("Failed to fetch related blogs:", error);
    }

    const blocks = parseBlogContent(blog.content);
    const tocItems = blocks.flatMap((block) => {
        if (block.type === "list") {
            return block.items.flatMap((item) =>
                item.heading ? [{ href: `#point-${item.number}`, label: item.heading }] : []
            );
        }
        if (block.type === "conclusion") {
            return [{ href: "#conclusion", label: block.label }];
        }
        return [];
    });

    return (
        <main className="bg-[#f8f7ef] text-[#16382d]">
            <article className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8 md:pt-40 lg:px-12 lg:pb-28">
                <Link
                    href="/blogs"
                    className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#c4d1c3] px-4 py-2 text-sm font-bold transition-colors hover:bg-[#e6eedf] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00703C]"
                >
                    <ArrowLeft aria-hidden="true" size={17} /> Back to blogs
                </Link>

                <header className="grid gap-6 border-b border-[#d1dacb] pb-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-end lg:gap-14 lg:pb-10">
                    <div>
                        <p className="mb-3 text-xs font-bold tracking-[0.16em] text-[#326445] uppercase">
                            {blog.category}
                        </p>
                        <h1 className="max-w-4xl font-serif text-4xl leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
                            {blog.title}
                        </h1>
                    </div>
                    <div className="space-y-3 border-l-2 border-[#8db383] pl-4 text-sm text-[#465b51] sm:text-base lg:mb-1 lg:pl-6">
                        <p className="flex items-center gap-2.5">
                            <User aria-hidden="true" size={17} className="shrink-0 text-[#326445]" />
                            <span>
                                By <strong className="font-semibold text-[#16382d]">{blog.author}</strong>
                            </span>
                        </p>
                        <p className="flex items-center gap-2.5">
                            <Calendar aria-hidden="true" size={17} className="shrink-0 text-[#326445]" />
                            <time dateTime={blog.date}>{formatBlogDate(blog.date)}</time>
                        </p>
                    </div>
                </header>

                <BlogImage
                    blog={blog}
                    alt={blog.title}
                    eager
                    className="mt-8 h-[clamp(15rem,44vw,29rem)] rounded-[1.75rem]"
                />

                <div
                    className={
                        tocItems.length > 0
                            ? "mt-10 grid items-start gap-9 lg:mt-14 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16"
                            : "mt-10 lg:mt-14"
                    }
                >
                    {tocItems.length > 0 && (
                        <nav
                            aria-labelledby="article-contents"
                            className="rounded-2xl bg-[#e9efe2] p-5 lg:sticky lg:top-32 lg:p-6"
                        >
                            <h2 id="article-contents" className="mb-3 text-sm font-bold">
                                In this article
                            </h2>
                            <ul className="space-y-2">
                                {tocItems.map((item) => (
                                    <li key={item.href}>
                                        <a
                                            href={item.href}
                                            className="flex items-start gap-2 py-1 text-sm leading-snug text-[#375347] underline-offset-4 hover:underline"
                                        >
                                            <ArrowDown aria-hidden="true" size={15} className="mt-0.5 shrink-0" />
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}

                    <div className="max-w-[68ch] space-y-9">
                        {withContentKeys(blocks).map(({ item: block, key }) => {
                            if (block.type === "list") {
                                return (
                                    <ol key={key} className="space-y-6">
                                        {withContentKeys(block.items).map(({ item, key: itemKey }) => (
                                            <li
                                                key={itemKey}
                                                id={`point-${item.number}`}
                                                className="scroll-mt-32 border-b border-[#d1dacb] pb-6 last:border-0 last:pb-0"
                                            >
                                                <div className="flex items-start gap-4">
                                                    <span className="font-serif text-2xl leading-none font-semibold text-[#326445] sm:text-3xl">
                                                        {item.number.padStart(2, "0")}
                                                    </span>
                                                    <div>
                                                        {item.heading && (
                                                            <h2 className="mb-2 font-serif text-2xl leading-tight tracking-tight sm:text-3xl">
                                                                {item.heading}
                                                            </h2>
                                                        )}
                                                        <p className="text-lg leading-[1.8] text-[#374a40]">
                                                            {item.body}
                                                        </p>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ol>
                                );
                            }

                            if (block.type === "conclusion") {
                                return (
                                    <section
                                        key={key}
                                        id="conclusion"
                                        className="scroll-mt-32 rounded-2xl border-l-4 border-[#00703C] bg-[#e9efe2] p-6 sm:p-7"
                                    >
                                        <h2 className="mb-2 text-xs font-bold tracking-[0.14em] text-[#326445] uppercase">
                                            {block.label}
                                        </h2>
                                        <p className="text-lg leading-[1.8] text-[#16382d]">{block.text}</p>
                                    </section>
                                );
                            }

                            return (
                                <p
                                    key={key}
                                    className="text-lg leading-[1.8] whitespace-pre-line text-[#374a40]"
                                >
                                    {block.text}
                                </p>
                            );
                        })}
                        <BlogImage
                            blog={blog}
                            variant="supporting"
                            className="h-[clamp(13rem,46vw,23rem)] rounded-2xl"
                        />
                    </div>
                </div>

                {otherPosts.length > 0 && (
                    <section aria-labelledby="keep-reading" className="mt-14 border-t border-[#d1dacb] pt-8 lg:mt-18">
                        <h2 id="keep-reading" className="mb-5 font-serif text-3xl tracking-tight">
                            Keep reading
                        </h2>
                        <ul className="grid gap-4 sm:grid-cols-2">
                            {otherPosts.map((post) => (
                                <li key={post.blog_id}>
                                    <Link
                                        href={`/blogs/blog/${post.blog_id}`}
                                        className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-[#d1dacb] bg-[#fffef9] p-5 transition-colors hover:bg-[#e9efe2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00703C]"
                                    >
                                        <span>
                                            <span className="block text-xs font-bold tracking-[0.12em] text-[#326445] uppercase">
                                                {post.category}
                                            </span>
                                            <span className="mt-2 block font-serif text-2xl leading-tight">
                                                {post.title}
                                            </span>
                                            <span className="mt-2 block text-sm text-[#465b51]">
                                                {post.author} ·{" "}
                                                <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                                            </span>
                                        </span>
                                        <ArrowUpRight aria-hidden="true" size={20} className="shrink-0 text-[#236040]" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </article>
        </main>
    );
}
