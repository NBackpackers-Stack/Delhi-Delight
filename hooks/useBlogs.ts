import { getBlogById, getBlogs, type BlogPost } from "@/libs/blogs";

function getBlogImages({ hero_image, helper_image }: BlogPost) {
    const cover = hero_image ?? helper_image;
    return {
        cover,
        supporting: helper_image === cover ? null : helper_image,
    };
}

export function useBlogs() {
    return { getBlogs, getBlogById, getBlogImages };
}
