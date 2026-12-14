// @description Ocean, Forest, Ember and Midnight color themes for the Themes screen
// @version 1.0.1
// @author dariussbezy (https://github.com/dariussbezy "GitHub")
// @platform mobile
"use strict";
(() => {
  // plugins/rusty-color-themes/src/index.ts
  phoenix.themePacks.register({
    colors: [
      {
        id: "ocean",
        name: "Ocean",
        description: "Deep blue surfaces with a cyan accent.",
        hue: 205,
        saturation: 0.45,
        darken: 0.85,
        accent: 4281054169
      },
      {
        id: "forest",
        name: "Forest",
        description: "Green-gray surfaces with a leaf accent.",
        hue: 140,
        saturation: 0.3,
        darken: 0.9,
        accent: 4282627457
      },
      {
        id: "ember",
        name: "Ember",
        description: "Warm dark surfaces with an orange accent.",
        hue: 20,
        saturation: 0.35,
        darken: 0.85,
        accent: 4293951548
      },
      {
        id: "midnight",
        name: "Midnight",
        description: "Near-black surfaces with Discord's blurple.",
        darken: 0.45,
        accent: 4283983346
      }
    ]
  });
})();
