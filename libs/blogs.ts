import axios from "axios";

export type BlogPost = {
    blog_id: string;
    title: string;
    content: string;
    date: string;
    author: string;
    category: string;
};

export type BlogsResponse = {
    status: string;
    count: number;
    data: BlogPost[];
};

export type BlogResponse = {
    status: string;
    data: BlogPost;
};

export type BlogListItem = {
    number: string;
    heading?: string;
    body: string;
};

export type BlogContentBlock =
    | { type: "paragraph"; text: string }
    | { type: "list"; items: BlogListItem[] }
    | { type: "conclusion"; label: string; text: string };

const REQUEST_TIMEOUT_MS = 15000;

function getBlogsClient() {
    const baseURL = process.env.BLOGS_API_URL?.trim().replace(/\/+$/, "");
    if (!baseURL) {
        throw new Error("BLOGS_API_URL environment variable is not configured.");
    }

    return axios.create({
        baseURL,
        timeout: REQUEST_TIMEOUT_MS,
        headers: { Accept: "application/json" },
    });
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isBlogPost(value: unknown): value is BlogPost {
    if (!isRecord(value)) {
        return false;
    }

    return (
        typeof value.blog_id === "string" &&
        typeof value.title === "string" &&
        typeof value.content === "string" &&
        typeof value.date === "string" &&
        typeof value.author === "string" &&
        typeof value.category === "string"
    );
}

export async function getBlogs(): Promise<BlogPost[]> {
    const { data } = await getBlogsClient().get<unknown>("");
    console.log("data-------123123", data);


    if (
        !isRecord(data) ||
        data.status !== "success" ||
        !Array.isArray(data.data) ||
        !data.data.every(isBlogPost)
    ) {
        throw new Error("Unexpected response format from blogs API.");
    }

    return data.data;
}

export async function getBlogById(id: string): Promise<BlogPost | null> {
    const trimmedId = id.trim();
    if (!trimmedId || trimmedId === "." || trimmedId === "..") {
        return null;
    }

    try {
        const { data } = await getBlogsClient().get<unknown>("/" + encodeURIComponent(trimmedId));

        if (!isRecord(data) || data.status !== "success" || !isBlogPost(data.data)) {
            throw new Error("Unexpected response format from blogs API.");
        }

        return data.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
            return null;
        }
        throw error;
    }
}

export function formatBlogDate(dateString: string): string {
    const parsed = new Date(dateString);
    if (Number.isNaN(parsed.getTime())) {
        return dateString;
    }

    return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    }).format(parsed);
}

export function getBlogExcerpt(content: string, maxLength = 220): string {
    const firstBlock =
        content
            .split(/\r?\n\s*\r?\n/)
            .map((block) => block.replace(/\s+/g, " ").trim())
            .find(Boolean) ?? "";

    if (firstBlock.length <= maxLength) {
        return firstBlock;
    }

    const truncated = firstBlock.slice(0, maxLength);
    const lastSpace = truncated.lastIndexOf(" ");
    return (lastSpace > 0 ? truncated.slice(0, lastSpace) : truncated).trimEnd() + "…";
}

function parseListItem(line: string): BlogListItem | null {
    const match = line.match(/^(\d+)\.\s+(.+)$/);
    if (!match) {
        return null;
    }

    const [, number, rest] = match;
    const colonIndex = rest.indexOf(":");
    if (colonIndex > 0 && colonIndex <= 80 && !rest.slice(0, colonIndex).includes(".")) {
        const heading = rest.slice(0, colonIndex).trim();
        const body = rest.slice(colonIndex + 1).trim();
        if (heading && body) {
            return { number, heading, body };
        }
    }

    return { number, body: rest.trim() };
}

export function parseBlogContent(content: string): BlogContentBlock[] {
    const rawBlocks = content
        .split(/\r?\n\s*\r?\n/)
        .map((block) => block.trim())
        .filter(Boolean);

    const blocks: BlogContentBlock[] = [];

    for (const rawBlock of rawBlocks) {
        const lines = rawBlock
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean);
        const listItems = lines.map(parseListItem);

        if (lines.length > 0 && listItems.every((item): item is BlogListItem => item !== null)) {
            const previous = blocks[blocks.length - 1];
            if (previous?.type === "list") {
                previous.items.push(...listItems);
            } else {
                blocks.push({ type: "list", items: listItems });
            }
            continue;
        }

        const conclusionMatch = rawBlock.match(/^(Conclusion):\s*([\s\S]+)$/i);
        if (conclusionMatch) {
            blocks.push({
                type: "conclusion",
                label: conclusionMatch[1],
                text: conclusionMatch[2].trim(),
            });
            continue;
        }

        blocks.push({ type: "paragraph", text: rawBlock });
    }

    return blocks;
}
