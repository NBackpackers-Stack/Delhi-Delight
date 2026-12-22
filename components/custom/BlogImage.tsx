import { useBlogs } from "@/hooks/useBlogs";
import type { BlogPost } from "@/libs/blogs";
import Image from "next/image";

type BlogImageProps = {
    blog: BlogPost;
    className: string;
    variant?: "cover" | "supporting";
    alt?: string;
    eager?: boolean;
};

export default function BlogImage({
    blog,
    className,
    variant = "cover",
    alt = "",
    eager = false,
}: BlogImageProps) {
    const { getBlogImages } = useBlogs();
    const src = getBlogImages(blog)[variant];
    if (!src) return null;

    return (
        <div className={`relative overflow-hidden bg-[#d1dacb] ${className}`}>
            <Image
                src={src}
                alt={alt}
                fill
                unoptimized
                loading={eager ? "eager" : "lazy"}
                className="object-cover"
            />
        </div>
    );
}
