<h1 align="center">Rusty Community Plugins</h1>
<p align="center"><strong>Plugins for <a href="https://github.com/Rusty-Discord/Rusty">Rusty</a>, made by the community.</strong></p>
<p align="center">Rusty is a client modification for Discord's native Phoenix client on Android and iOS.</p>

## About

This repository holds the source of community plugins for Rusty. Every plugin is reviewed, built from source by CI and published with its SHA-256, so what you install is exactly what's here.

## Install these plugins

In Discord: **Settings > Rusty > Plugins**, the gear (**Advanced**) > **Add repository**, then type:

```text
Rusty-Discord/rusty-community-plugins
```

or the index URL:

```text
https://rusty-discord.github.io/rusty-community-plugins/index.json
```

Newer Rusty builds add this repository by default. `index.json` at the root of this repository is the same index (CI keeps it current; don't edit it by hand).

Then install from **Browse**. Updates arrive like Rusty's own plugins.

## Plugins

<!-- PLUGINS_TABLE_BEGIN -->

| Name | Description | Authors | Platforms | Version |
| --- | --- | --- | --- | --- |
| [Copy Tools](plugins/copy-tools) | Adds Copy text, Copy message ID and Copy author ID to the message menu | dariussbezy (https://github.com/dariussbezy "GitHub") | all | 1.0.0 |
| [Rusty Color Themes](plugins/rusty-color-themes) | 12 color themes for the Themes screen: Ocean, Forest, Ember, Rose, Grape, Sunset, Mint, Crimson, Sand, Arctic, Slate and Lime | dariussbezy (https://github.com/dariussbezy "GitHub") | mobile | 1.1.0 |

<!-- PLUGINS_TABLE_END -->

## Add your plugin

Read [CONTRIBUTING.md](CONTRIBUTING.md), then open a pull request that adds `plugins/<your-plugin>/`. Start from the [plugin template](https://github.com/Rusty-Discord/rusty-plugin-template) and the [developer docs](https://github.com/Rusty-Discord/Rusty/blob/main/docs/plugins/README.md).

## Safety

Plugins here can't read your token or password, can't send anything you didn't ask for, and ask only for the permissions they use. CI runs the same scanner Rusty runs on install, and a maintainer reads every change before it merges. Found a plugin misbehaving? [Open an issue](https://github.com/Rusty-Discord/rusty-community-plugins/issues/new/choose).

## For maintainers

- Pull requests run `Validate`: type-check, build, Rusty's scanner, manifest checks, and a version bump for every changed plugin.
- A push to `main` runs `Publish`: it builds every plugin, deploys `index.json` and the bundles to GitHub Pages, refreshes the `plugins` release (`external.json`) and the table above.
