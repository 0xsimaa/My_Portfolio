# 0xsimaa — Portfolio

Personal portfolio and blog for **Mahaavia Imran** (`0xsimaa`) — cybersecurity
student at Air University, Islamabad, and offensive security practitioner.

Built with Next.js (app router), Contentlayer, Tailwind CSS and next-themes,
following the structure and conventions of the reference portfolio in
`../my-portfolio`.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where the content lives

Everything on the site is data-driven — no copy is hard-coded in a page.

| What | File |
| --- | --- |
| Name, handle, email, socials, taglines, deployed URL | `content/data/site.ts` |
| Projects (the grid, the featured strip, the filters) | `content/data/projects.ts` |
| Experience, education, certifications, training | `content/data/experience.ts` |
| Technical skills | `content/data/skills.ts` |
| Public notes/research repos | `content/data/notes.ts` |
| About page prose | `content/pages/about.mdx` |
| Blog and CTF posts | `content/posts/*.mdx` |

### Adding a project

Append an object to `projects` in `content/data/projects.ts`. Set
`repo: null` for work whose source is not public — the card then shows a
`source private` badge instead of a dead link. Set `featured: true` to surface
it on the landing page.

### Adding a post

Drop an `.mdx` file into `content/posts/`. Copy
`content/posts/template-writeup.mdx` for the frontmatter reference. A post with
`category: "CTF"` is listed on **/ctf** as well as **/blog**; `draft: true`
hides it everywhere.

## Contact form

The form posts to [Web3Forms](https://web3forms.com), which is submit-only, so
the access key is public by design and no server route or secret is required.

```bash
cp .env.example .env.local
# then set NEXT_PUBLIC_WEB3FORMS_KEY
```

Without a key the form renders a configured-notice with a `mailto:` fallback
rather than failing at submit.

## Deploying to Vercel

1. Push this folder to its own GitHub repository.
2. In Vercel, **Add New → Project** and import that repo. The framework is
   detected as Next.js; the default build command (`next build`) and output
   settings are correct, so nothing needs changing.
3. Add the contact-form key under **Settings → Environment Variables**:

   | Name | Value | Environments |
   | --- | --- | --- |
   | `NEXT_PUBLIC_WEB3FORMS_KEY` | your Web3Forms access key | Production, Preview, Development |

   `NEXT_PUBLIC_*` variables are inlined at build time, so after adding it,
   **redeploy** for the live form to appear. Until then the contact page shows
   an "Email me" card instead — visitors never see a setup notice.
4. Once the domain is live, set `site.url` in `content/data/site.ts` to it
   (e.g. `https://0xsimaa.vercel.app` or a custom domain) and redeploy. That
   value feeds `metadataBase`, the Open Graph tags, `sitemap.xml` and the RSS
   feed, so social previews and search listings depend on it.

No server, database or secret is required: every route is statically
prerendered except the RSS feed and the OG image.

## Before deploying

- Set `site.url` in `content/data/site.ts` to the real domain.
- Confirm the LinkedIn and Medium URLs in `content/data/site.ts`.
- The CV credits **PECB** for the ISO 27001 certificate, but the certificate
  image itself is issued by **SkillFront** — the site follows the certificate.
