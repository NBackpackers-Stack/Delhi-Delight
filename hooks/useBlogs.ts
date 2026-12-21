import { getBlogById, getBlogs } from "@/libs/blogs";

export function useBlogs() {
    return { getBlogs, getBlogById };
}
