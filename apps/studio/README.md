# Studio

Sanity Studio v6, configured with the Writing Room plugin ([`sanity-plugin-writing-room`](https://github.com/mematthew123/sanity-plugin-writing-room), installed from npm).

- `sanity.config.ts` adds the plugin, lists the types the room writes (`post` and `page`) and says where each is previewed on the Reading Site.
- `src/schema/` holds the schema: the plugin's starter types (a `post` document and its `body`: Portable Text with images, embeds, code blocks and section breaks) and this Studio's own `page`.
- `writingRoomTheme` (from `sanity-plugin-writing-room/theme`) gives the rest of the Studio the Writing Room's paper, neutrals, accent and UI typeface.
- `src/lib/env.ts` reads the project, dataset and Reading Site URL from `.env.local`.
- `seed/` holds the sample Posts and Page added by `pnpm seed`.

The plugin adds the Writing Room Tool, an "Open in Writing Room" action on Posts and Pages, and wraps the built-in Publish so one published from the form gets the same slug and date as one published from the room. See [its README](https://github.com/mematthew123/sanity-plugin-writing-room#readme).

Copy `.env.example` to `.env.local`, then run `pnpm dev` from the repo root. See the [root README](../../README.md) for setup and deployment, including why auto-updates are off.
