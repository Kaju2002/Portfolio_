# Ulakeeswaran Kajanthan — Portfolio

[Live portfolio](https://kajanthan-one.vercel.app/)

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4.

## Local development

```bash
npm install
cp .env.example .env.local
# Add your Web3Forms access key to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Name | Required | Description |
|------|----------|-------------|
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Yes (for contact form) | Access key from [web3forms.com](https://web3forms.com) |

Do not commit `.env.local`.

## Deploy on Vercel

1. Push this repo to GitHub (or import the folder in Vercel).
2. In Vercel: **Add New Project** → import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. Project Settings → **Environment Variables** → add:
   - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` = your Web3Forms key
5. Deploy.
6. In Web3Forms dashboard, allow your Vercel domain if domain restriction is enabled.
7. Test the contact form on the live URL.

Build command: `npm run build`  
Output: Next.js default (no extra config needed).

## Notes

- No resume upload — use **Contact Me** and **My Resume** (PDF download from `/resume.pdf`).
- Project cover images under `public/images/projects/` are placeholders until real screenshots are added.
