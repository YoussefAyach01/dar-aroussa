# Dar Aroussa

> **Concept demo.** A self-initiated design and engineering proposal, not affiliated with any real business. Names, prices and copy are placeholders.

Animated one-page site for Dar Aroussa (دار العروسة), a rental atelier for traditional Moroccan
wedding wear (caftans, takchitas, jabadors). Visitors build a selection from the collection, see a
live estimate, and send a request. Signature: a push-in from the whole embroidered kaftan to a macro
of the gold thread, scrubbed by scroll.

## Run

```
npm install
npm run dev      # http://localhost:3000
npm test         # estimate + request validation tests
npm run lint
```

## Copy, names and prices

Everything (the name "Dar Aroussa", pieces, prices in MAD, 3-day rental, FAQ) lives in `src/lib/content.ts`.
These are PLACEHOLDERS chosen by us and must be confirmed with the client. Product photos in `public/photos` are AI-generated illustrations (Google Gemini), labelled as such on the page.

## Hero video

`public/media/frames` (1120 px) and `frames-m` (800 px, phones) are 80 frames from an AI-generated clip
(Google Gemini / Veo, 8 fps). The page labels it as an illustration. Replace with the client's real
footage: `ffmpeg -i clip.mp4 -vf "fps=8,scale=1120:-2" -c:v libwebp -quality 60 public/media/frames/f%03d.webp`
(and `scale=800` for `frames-m`), then update `FRAMES` in `src/components/Hero.tsx`.

## Request form

`POST /api/enquiry` validates input, has a honeypot and a simple rate limit. Set the variables in
`.env.example` to send real e-mail (Resend). Without them it replies "demo" and the UI says the request
was not sent. Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to show a WhatsApp button.

## Deploy

Vercel (no custom domain yet): `vercel deploy --prod`. Add the env vars in the Vercel dashboard.
