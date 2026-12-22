import BlogImage from "@/components/custom/BlogImage";
import {
    type BlogPost,
    formatBlogDate,
    getBlogExcerpt,
    getBlogs,
    parseBlogContent,
} from "@/libs/blogs";
import { pageMetadata } from "@/libs/seo";
import { ArrowRight, ArrowUpRight, Calendar, User } from "lucide-react";
import Link from "next/link";

const description = "Menu ideas and practical catering tips for weddings, office lunches and private events.";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata("/blogs", "Catering Blog", description);

export default async function BlogsPage() {
    let blogs: BlogPost[] = [];
    let loadFailed = false;

    try {
        blogs = await getBlogs();
    } catch (error) {
        console.error("Failed to fetch blogs:", error);
        loadFailed = true;
    }

    const [featured, ...otherPosts] = blogs;
    const featuredHeadings = featured
        ? parseBlogContent(featured.content)
              .flatMap((block) =>
                  block.type === "list"
                      ? block.items.flatMap((item) => (item.heading ? [item.heading] : []))
                      : []
              )
              .slice(0, 3)
        : [];

    return (
        <main className="bg-[#f8f7ef] text-[#16382d]">
            <div className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8 md:pt-40 lg:px-12 lg:pb-28">
                <header className="mb-8 flex flex-col gap-4 border-b border-[#d1dacb] pb-7 lg:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
                    <h1 className="font-serif text-6xl leading-[0.95] tracking-tight sm:text-7xl lg:text-[6.5rem]">
                        Catering Blog
                    </h1>
                    <p className="max-w-sm text-base leading-relaxed text-[#465b51] sm:text-lg">{description}</p>
                </header>

                {featured ? (
                    <article>
                        <Link
                            href={`/blogs/blog/${featured.blog_id}`}
                            className="group grid overflow-hidden rounded-[1.75rem] bg-[#143e31] text-[#fffdf4] shadow-lg shadow-[#143e31]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00703C] md:grid-cols-[1.35fr_0.65fr]"
                        >
                            <BlogImage
                                blog={featured}
                                eager
                                className="h-[clamp(14rem,36vw,25rem)] md:col-span-2"
                            />
                            <div className="flex flex-col items-start justify-center px-7 py-9 sm:p-10 lg:p-14">
                                <p className="text-xs font-bold tracking-[0.16em] text-[#bae7a8] uppercase">
                                    {featured.category}
                                </p>
                                <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.06] tracking-tight lg:text-5xl">
                                    {featured.title}
                                </h2>
                                <p className="mt-4 max-w-xl leading-relaxed text-[#dbe9de]">
                                    {getBlogExcerpt(featured.content)}
                                </p>
                                <span className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#daefbf] px-5 py-3 text-sm font-bold text-[#143e31] transition-colors group-hover:bg-white">
                                    Read article <ArrowRight aria-hidden="true" size={17} />
                                </span>
                            </div>
                            <div className="flex flex-col justify-between gap-6 border-t border-[#2c6250] bg-[#1b4d3d] px-7 py-8 sm:p-10 md:border-t-0 md:border-l">
                                <div className="space-y-4">
                                    <p className="text-xs font-bold tracking-[0.16em] text-[#bae7a8] uppercase">
                                        Featured article
                                    </p>
                                    <div className="space-y-2 text-sm text-[#e8f2ea]">
                                        <p className="flex items-center gap-2.5">
                                            <User aria-hidden="true" size={16} className="shrink-0 text-[#bae7a8]" />
                                            <span>{featured.author}</span>
                                        </p>
                                        <p className="flex items-center gap-2.5">
                                            <Calendar aria-hidden="true" size={16} className="shrink-0 text-[#bae7a8]" />
                                            <time dateTime={featured.date}>{formatBlogDate(featured.date)}</time>
                                        </p>
                                    </div>
                                </div>
                                {featuredHeadings.length > 0 && (
                                    <div className="border-t border-[#2c6250] pt-5">
                                        <p className="mb-3 text-xs font-bold tracking-[0.14em] text-[#bae7a8] uppercase">
                                            Key topics
                                        </p>
                                        <ul className="space-y-2 text-sm leading-snug text-[#dbe9de]">
                                            {featuredHeadings.map((heading) => (
                                                <li key={heading}>{heading}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </Link>
                    </article>
                ) : (
                    <section className="rounded-[1.75rem] border border-[#d1dacb] bg-[#fffef9] px-7 py-12 text-center sm:px-10 sm:py-16">
                        <p className="text-lg text-[#465b51]">
                            {loadFailed
                                ? "We could not load articles right now. Please check back shortly."
                                : "No articles have been published yet. Please check back soon."}
                        </p>
                    </section>
                )}

                {otherPosts.length > 0 && (
                    <section aria-labelledby="more-articles" className="mt-14 sm:mt-20">
                        <h2 id="more-articles" className="mb-5 font-serif text-3xl tracking-tight sm:mb-7 sm:text-4xl">
                            More articles
                        </h2>
                        <ul className="grid gap-6 sm:grid-cols-2 lg:gap-8">
                            {otherPosts.map((blog) => (
                                <li key={blog.blog_id}>
                                    <article className="h-full">
                                        <Link
                                            href={`/blogs/blog/${blog.blog_id}`}
                                            className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#d1dacb] bg-[#fffef9] transition-shadow hover:shadow-lg hover:shadow-[#143e31]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00703C]"
                                        >
                                            <BlogImage blog={blog} className="h-48 sm:h-56 lg:h-64" />
                                            <div className="flex flex-1 flex-col p-6 lg:p-8">
                                                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                                    <p className="font-bold tracking-[0.14em] text-[#326445] uppercase">
                                                        {blog.category}
                                                    </p>
                                                    <time dateTime={blog.date} className="text-[#465b51]">
                                                        {formatBlogDate(blog.date)}
                                                    </time>
                                                </div>
                                                <h3 className="mt-4 max-w-lg font-serif text-3xl leading-tight tracking-tight">
                                                    {blog.title}
                                                </h3>
                                                <p className="mt-3 mb-7 leading-relaxed text-[#465b51]">
                                                    {getBlogExcerpt(blog.content)}
                                                </p>
                                                <div className="mt-auto flex items-center justify-between gap-4 border-t border-[#e2e8dc] pt-4 text-sm">
                                                    <span className="flex items-center gap-2 text-[#465b51]">
                                                        <User aria-hidden="true" size={15} className="shrink-0" />
                                                        {blog.author}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 font-bold text-[#236040] group-hover:underline">
                                                        Read article <ArrowUpRight aria-hidden="true" size={17} />
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </article>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </main>
    );
}
