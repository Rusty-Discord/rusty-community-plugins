// A theme plugin: it only registers color themes, so it moves to Themes > Manage theme plugins.
// Pick a theme under Themes > Colors; Discord reloads to apply it everywhere.

phoenix.themePacks.register({
  colors: [
    {
      id: "ocean",
      name: "Ocean",
      description: "Deep blue surfaces with a cyan accent.",
      hue: 205,
      saturation: 0.45,
      darken: 0.85,
      accent: 0xff2bb3d9,
    },
    {
      id: "forest",
      name: "Forest",
      description: "Green-gray surfaces with a leaf accent.",
      hue: 140,
      saturation: 0.3,
      darken: 0.9,
      accent: 0xff43b581,
    },
    {
      id: "ember",
      name: "Ember",
      description: "Warm dark surfaces with an orange accent.",
      hue: 20,
      saturation: 0.35,
      darken: 0.85,
      accent: 0xfff0803c,
    },
    {
      id: "midnight",
      name: "Midnight",
      description: "Near-black surfaces with Discord's blurple.",
      darken: 0.45,
      accent: 0xff5865f2,
    },
  ],
});
