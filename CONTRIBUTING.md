# Contributing a plugin

Thanks for making something for Rusty. This page is everything you need to get a plugin listed.

## Before you start

- Read the [developer docs](https://github.com/Rusty-Discord/Rusty/blob/main/docs/plugins/README.md), at least [Getting started](https://github.com/Rusty-Discord/Rusty/blob/main/docs/plugins/getting-started.md) and [Manifest and permissions](https://github.com/Rusty-Discord/Rusty/blob/main/docs/plugins/manifest.md).
- Build and try your plugin first, ideally in your own repository made from the [template](https://github.com/Rusty-Discord/rusty-plugin-template). Its folder layout is the same as here, so moving a plugin over is a copy.
- This repository takes script plugins (TypeScript or JavaScript) built from source. Rust/WebAssembly plugins go to the [Rusty repository](https://github.com/Rusty-Discord/Rusty) or your own repository's releases.

## Rules

A pull request that breaks any of these is closed.

1. No self-bots: the plugin never sends messages, reactions, joins or any request the user didn't trigger. No automation, no scraping, no mass requests.
2. No credentials: never read, log, store or send a token, password, `authorization` header or session data. Never ask the user for their Discord token.
3. No hidden code: readable source only. No minified or obfuscated code, no `eval`/`new Function`, no code downloaded and run at runtime.
4. Least permissions: the manifest lists only the permissions the code uses, and the pull request says why each is needed.
5. No tracking: no analytics, telemetry or data sent to third parties beyond what the feature needs, and the description says when a plugin talks to another service.
6. Respect Discord's users: nothing that harasses, spams, deanonymizes or collects data about other people.
7. You wrote it, or you have the right to submit it. Ports of Valenced or other mods' plugins credit the original authors in `author` or `contributors`, and keep their license terms.
8. English for code, settings and UI text.
9. Discord's native elements first: settings through `phoenix.settings.define`, pages from Discord's components (groups, table rows, switch and radio rows, buttons), toasts and sheets, `ic_mana_*` icons and Discord's colors. A custom view only where no native component can do it, with a comment saying why.

## Add a plugin

1. Fork this repository and create a branch.
2. Add `plugins/<name>/` (`<name>` is lowercase letters, digits and `-`, and becomes the plugin's file name):

   ```text
   plugins/<name>/
     manifest.ts
     src/index.ts      (or index.tsx; more files under src/ are fine)
     README.md         optional: what it does, screenshots, known limits
   ```

   `manifest.ts`:

   ```ts
   export default {
     description: "One sentence that says what it does",
     version: "1.0.0",
     author: "Your Name <YOUR_DISCORD_ID> (https://github.com/you \"GitHub\")",
     contributors: ["Someone Else <THEIR_DISCORD_ID>"], // optional
     permissions: ["gateway"], // only what you use; leave out when none
     platform: "mobile", // optional: omit to run everywhere
   } satisfies Phoenix.Manifest;
   ```

3. Check it locally:

   ```sh
   npm ci
   npm run check
   npm run build <name>
   node scripts/validate.mjs --base origin/main
   ```

4. Test it on a phone: install `dist/<name>.js` with **Settings > Rusty > Plugins > Advanced > Install from file**. Say in the pull request what you tested on Android and on iOS.
5. Open a pull request and fill in the template.

## Update a plugin

Change the files under `plugins/<name>/` and raise `version` in its `manifest.ts`. CI refuses a change that doesn't raise it above the published version, because Rusty offers updates by version.

To keep the version you are replacing in Rusty's version picker, first save its published bundle as `plugins/<name>/versions/<old version>.js` (`npm run build <name>` before your change writes it to `dist/<name>.js`). The index then lists every kept version under `versions`, with `latest` pointing at the new one.

A theme plugin can say what it brings with `contains` in `manifest.ts`: any of `colors`, `icons`, `fonts` and `emojis`, shown on its card, and `plugin` when it also does more than theming, so it is listed on the Plugins page too.

Only the plugin's authors and maintainers change a plugin. To fix someone else's, open an issue or tag them in your pull request.

## What CI checks

The `Validate` workflow runs on every pull request:

- `npm run check`: TypeScript against `types/phoenix.d.ts`.
- `npm run build`: every plugin bundles; manifests have a description, a `MAJOR.MINOR.PATCH` version, an author, known permissions and platforms; Rusty's install scanner finds nothing it would block (webhooks, token access, `authorization` headers, token-shaped strings). What it only notes (like `eval`) is printed for the reviewer.
- `scripts/validate.mjs`: changed plugins raise their version, no minified lines or binaries, no per-plugin `package.json`, and changes outside `plugins/` are flagged for a maintainer.

The built plugins are attached to the run as an artifact, so reviewers can install exactly what will ship.

## Review

A maintainer reads the code, checks the permissions against what it does, and may install it. Expect questions; small, focused plugins merge fastest. After merge, `Publish` lists the plugin within a few minutes.

## Third-party packages

Plugins can't add their own `package.json`. If you need a package, ask in the pull request: a maintainer may add it to the root `package.json` after reviewing it. Most plugins need none: QuickJS has ES2023 built in.

## License

A plugin is under this repository's license (MIT No Attribution) unless its folder has a `LICENSE` of its own. Ports keep the original plugin's license and say so in their folder.

## Removal

A plugin that breaks, stops being maintained or breaks a rule may be removed. Authors can ask for removal of their own plugin at any time.
