# BGV website

The public website for BGV: 27 pages, built with Next.js.

```bash
npm install
npm run dev
```

## Before launch

1. **Company details.** Replace every `[BRACKET]` in `lib/company.ts`. A few more sit in `content/legal.tsx`, and each article in `content/posts.tsx` needs an author and a date.
2. **Settings.** Set these where the site is hosted, or in `.env.local` on your computer.

| Name | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The public address, such as `https://www.example.com`. Until it is set, search engines are told to stay out. Needed when the site is built. |
| `NEXT_PUBLIC_SIGN_IN_URL` | The client portal. The Sign in link stays hidden until it is set. Needed when the site is built. |
| `DEMO_REQUEST_URL` | Where demo requests are sent, as a JSON `POST`. Until it is set, the form tells people it could not send. |

## Where things are

| Folder | What is in it |
|---|---|
| `app/` | One folder for each page, plus `sitemap.ts`, `robots.ts` and the sharing pictures in `og/` |
| `lib/pages.ts` | The title, description and address of every page. A page listed here appears in the sitemap. |
| `lib/check-pages.ts`, `lib/solutions.ts`, `lib/questions.ts` | Page text |
| `content/` | Articles and legal pages |
| `components/` | Shared pieces. `components/home/` is only for Home. |
| `app/globals.css` | Colours and fonts. The rest of the styling is in `styles/`. |
