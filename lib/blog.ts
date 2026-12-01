/*
 * Blog loader. Server-only (reads the file system at build time).
 *
 *   content/blog/<slug>.md     → one article: YAML front matter + Markdown body
 *   public/blog/<slug>/…       → that article's files (cover, inline images, PDFs…)
 *
 * Relative file names in the front matter and in the Markdown body resolve to
 * /blog/<slug>/<file>. A missing file fails the build with a clear message, so
 * a broken attachment link can't ship. See content/blog/README.md.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";
import { practiceAreas, routes, team } from "./site";

const POSTS_DIR = path.join(process.cwd(), "content", "blog");
const PUBLIC_DIR = path.join(process.cwd(), "public");
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const WORDS_PER_MINUTE = 200;

export type Attachment = {
  label: string;
  href: string;
  /** Upper-case file extension, e.g. "PDF". */
  ext: string;
  /** Human-readable size for local files, e.g. "84 KB". */
  size?: string;
};

export type Post = {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  dateLabel: string;
  author: string;
  /** Filled in when `author` matches a name in `team`. */
  authorRole?: string;
  area?: { slug: string; title: string };
  cover?: { src: string; alt: string };
  attachments: Attachment[];
  readMinutes: number;
  /** Demo copy: flagged on the page so it can't go live unnoticed. */
  demo: boolean;
  draft: boolean;
  html: string;
};

const fail = (file: string, msg: string): never => {
  throw new Error(`[blog] content/blog/${file}: ${msg}`);
};

const isExternal = (href: string) => /^(https?:)?\/\//i.test(href) || /^(mailto|tel):/i.test(href);

/** "cover.jpg" → "/blog/<slug>/cover.jpg"; absolute URLs and "/…" paths pass through. */
function resolveAsset(slug: string, file: string, src: string): string {
  if (isExternal(src) || src.startsWith("#")) return src;
  const href = src.startsWith("/") ? src : `/blog/${slug}/${src.replace(/^\.\//, "")}`;
  const onDisk = path.join(PUBLIC_DIR, decodeURI(href.split(/[?#]/)[0]));
  if (!fs.existsSync(onDisk)) fail(file, `"${src}" not found — expected it at public${href}`);
  return href;
}

function fileSize(href: string): string | undefined {
  if (isExternal(href)) return undefined;
  const bytes = fs.statSync(path.join(PUBLIC_DIR, decodeURI(href))).size;
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

const escapeAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function renderMarkdown(slug: string, file: string, body: string): string {
  const md = new Marked({
    gfm: true,
    walkTokens(token) {
      if (token.type === "link" || token.type === "image") {
        const t = token as Tokens.Link | Tokens.Image;
        t.href = resolveAsset(slug, file, t.href);
      }
    },
    renderer: {
      // External links open in a new tab.
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const t = title ? ` title="${escapeAttr(title)}"` : "";
        const ext = isExternal(href) && !/^(mailto|tel):/i.test(href) ? ` target="_blank" rel="noreferrer"` : "";
        return `<a href="${escapeAttr(href)}"${t}${ext}>${text}</a>`;
      },
      // ![alt](file.jpg "Caption") → image with a caption line underneath.
      image({ href, title, text }) {
        const img = `<img src="${escapeAttr(href)}" alt="${escapeAttr(text)}" loading="lazy" />`;
        return title ? `${img}<span class="post__caption">${title}</span>` : img;
      },
    },
  });
  return md.parse(body, { async: false }) as string;
}

function toIsoDate(file: string, value: unknown): string {
  const d = value instanceof Date ? value : new Date(String(value));
  if (!value || Number.isNaN(d.getTime())) fail(file, `"date" must be YYYY-MM-DD (got ${JSON.stringify(value)})`);
  return d.toISOString().slice(0, 10);
}

function loadPost(file: string): Post {
  const slug = file.replace(/\.md$/, "");
  if (!SLUG_RE.test(slug)) fail(file, "file name must be lower-case words joined by hyphens, e.g. my-article.md");

  const { data, content } = matter(fs.readFileSync(path.join(POSTS_DIR, file), "utf8"));
  for (const key of ["title", "excerpt", "date", "author"]) {
    if (!data[key]) fail(file, `front matter is missing "${key}"`);
  }

  const date = toIsoDate(file, data.date);
  const member = team.find((m) => m.name === data.author);

  let area: Post["area"];
  if (data.area) {
    const match = practiceAreas.find((a) => a.slug === data.area);
    if (!match) fail(file, `"area: ${data.area}" is not a practice-area slug (see practiceAreas in lib/site.ts)`);
    area = { slug: match!.slug, title: match!.title };
  }

  const attachments: Attachment[] = ((data.attachments ?? []) as { file?: string; label?: string }[]).map((a) => {
    if (!a?.file) fail(file, 'each attachment needs a "file"');
    const href = resolveAsset(slug, file, a.file!);
    return {
      href,
      label: a.label || path.basename(a.file!),
      ext: path.extname(href).replace(".", "").toUpperCase(),
      size: fileSize(href),
    };
  });

  const words = content.trim().split(/\s+/).length;

  return {
    slug,
    href: `${routes.blog}/${slug}`,
    title: String(data.title),
    excerpt: String(data.excerpt),
    date,
    dateLabel: new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }),
    author: String(data.author),
    authorRole: member?.role,
    area,
    cover: data.cover
      ? { src: resolveAsset(slug, file, String(data.cover)), alt: String(data.coverAlt ?? "") }
      : undefined,
    attachments,
    readMinutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
    demo: Boolean(data.demo),
    draft: Boolean(data.draft),
    html: renderMarkdown(slug, file, content),
  };
}

let cache: Post[] | null = null;

/** All published posts, newest first. Drafts only show in `npm run dev`. */
export function getPosts(): Post[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const files = fs.existsSync(POSTS_DIR)
    ? fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md")
    : [];
  cache = files
    .map(loadPost)
    .filter((p) => !p.draft || process.env.NODE_ENV !== "production")
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  return cache;
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);
