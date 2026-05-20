# transparencia-design

The TransparencIA design system as a single Markdown file (`design.md`) plus a live preview site.

Inspired by [design.md](https://getdesign.md).

## What's in here

- **[`design.md`](./design.md)** — the spec. Read it. Feed it to your LLM. Copy it.
- **`/app`** — Next.js preview site that visualises the system. Deployed at `design.transparencia.tech` (or wherever you point it).
- **`/bin/cli.js`** — `npx transparencia-design init` drops a fresh copy of `design.md` into the current directory.

## Use it in your own repo

The fastest path — drop the spec into your project so your AI tooling can see it:

```bash
npx transparencia-design init
```

That writes `design.md` to your current directory. Commit it. Point your editor / Claude Code / Cursor / whatever at the file.

Or just fetch the raw markdown:

```bash
curl -O https://raw.githubusercontent.com/TransparencIA-MX/transparencia-design/main/design.md
```

## Preview locally

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## How to keep it honest

`design.md` is the source of truth. The preview site should always render values that come from the spec — if you change a hex code in the markdown, the preview should mirror it. When in doubt, edit the markdown first.

## Adapting for another brand

The structure of `design.md` is the part to copy:

```
1. Identity / voice
2. Color
3. Typography
4. Layout & spacing
5. Visual motifs
6. Components
7. Image style + LLM prompts
8. Voice
9. Live data idiom
10. Adapting this for your project
```

Swap the values, keep the headings. The result is a file an LLM can read top-to-bottom and produce on-brand output without further coaching.

## License

MIT.
