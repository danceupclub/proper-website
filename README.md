# proper Website V2

Responsive Next.js implementation based on the supplied proper Markdown export and existing media.

## Local development

```bash
npm run dev -- -p 3001
```

## Production build

```bash
npm run build
npm start -- -p 3001
```

## Form integration

- Set `PROPER_FORM_WEBHOOK_URL` for quote/contact submissions.
- Set `PROPER_APPLICATION_WEBHOOK_URL` for applications.
- In development, both routes return a preview success response if no webhook is configured.
- In production, they return an honest `503` until connected.

Review `CONTENT_GAPS.md` and `LEGAL_REVIEW.md` before launch. Source Markdown is preserved in `sources/`; structured verified fields are in `content/`.
