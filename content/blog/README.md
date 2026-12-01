# Adding a blog article

Articles are Markdown files. The site reads them at build time, so there's no admin panel or database. Add the files, commit and redeploy.

```
content/blog/<slug>.md              ← the article (text + settings)
public/blog/<slug>/                 ← its files: cover, images, PDFs, Word docs…
```

`<slug>` is the article's address: `content/blog/rent-agreements.md` is published at `/blog/rent-agreements`. Use lower-case words joined by hyphens.

## 1. Write the article

Create `content/blog/<slug>.md`. The block between the `---` lines sets up the article; everything below it is the article body.

```markdown
---
title: "Rent Agreements: What Landlords Should Include"
excerpt: "One or two sentences shown on the blog page and in link previews."
date: 2026-12-15
author: Md. Rajaul Islam
area: land-property
cover: cover.jpg
coverAlt: A signed tenancy agreement on a desk
attachments:
  - file: rent-agreement-template.docx
    label: Rent agreement template
  - file: landlord-checklist.pdf
    label: Landlord checklist
---

The first paragraph is shown larger, as the article's lead.

## A section heading

Normal paragraphs, **bold**, *italic*, [links](https://example.com), lists:

- one
- two

![Description of the image for screen readers](floor-plan.jpg "Optional caption shown under the image.")
```

| Setting | Required | What it does |
|---|---|---|
| `title` | yes | Headline. Wrap it in quotes if it contains a colon. |
| `excerpt` | yes | Summary on the blog cards, under the headline, and in search/social previews. |
| `date` | yes | `YYYY-MM-DD`. Articles are listed newest first; the newest is the large lead card. |
| `author` | yes | Any name. If it matches a name in `team` (`lib/site.ts`), their role is shown too. |
| `area` | no | A practice-area slug (e.g. `taxation-vat`, `land-property`, `corporate-commercial`, `litigation-disputes`; the full list is `practiceAreas` in `lib/site.ts`). Shows the area on the card and links to it. |
| `cover` | no | File name in the article's folder, or a full `https://` image URL. Landscape, at least 1600px wide. |
| `coverAlt` | no | Describes the cover for screen readers. |
| `attachments` | no | Downloads listed beside the article, each with a `file` and a `label`. The file type and size are shown automatically. |
| `draft` | no | `true` shows the article only in `npm run dev`, not on the live site. |
| `demo` | no | `true` adds a "demo article" note. The four starter articles have it; delete them or remove the flag before launch. |

## 2. Add the attachments

Put every file the article uses in `public/blog/<slug>/`, named exactly as in the article:

```
public/blog/rent-agreements/
  cover.jpg
  floor-plan.jpg
  rent-agreement-template.docx
  landlord-checklist.pdf
```

- In the article, refer to these files by **name only** (`cover.jpg`, `![…](floor-plan.jpg)`, `[download the template](rent-agreement-template.docx)`). The site turns that into `/blog/<slug>/<file>`.
- Any file type works for attachments (PDF, DOCX, XLSX, images). Keep each one under a few MB.
- Compress photos first (JPG or WebP, about 1600–2000px wide).
- **A missing or misspelled file stops the build** with a message naming the article and the expected path, so broken downloads never reach the live site.

## 3. Check and publish

```bash
npm run dev      # open http://localhost:3000/blog and read the article
npm run build    # must finish without errors
```

Then commit both the `.md` file and the `public/blog/<slug>/` folder, and redeploy.

To remove an article, delete its `.md` file and its folder. To change one, edit the file; the address stays the same as long as the file name does.
