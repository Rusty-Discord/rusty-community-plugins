// Three rows in the message long-press menu. Needs no permissions: the menu's context carries the
// message as Phoenix cached it.

const settings = phoenix.settings.define({
  text: { type: "switch", title: "Copy text", description: "The message's text, as sent", default: true },
  messageId: { type: "switch", title: "Copy message ID", default: true },
  authorId: { type: "switch", title: "Copy author ID", default: false },
});

function copied(value: string, what: string) {
  phoenix.ui.copy(value);
  phoenix.ui.toast(`Copied ${what}!`);
}

phoenix.ui.addMessageAction({
  label: "Copy text",
  icon: "res://ic_mana_copy",
  visible: (ctx) => settings.text && !!ctx.message?.content,
  onPress: (ctx) => {
    const content = ctx.message?.content;
    if (content) copied(content, "text");
  },
});

phoenix.ui.addMessageAction({
  label: "Copy message ID",
  icon: "res://ic_mana_id",
  visible: () => settings.messageId,
  onPress: (ctx) => copied(ctx.messageId, "message ID"),
});

phoenix.ui.addMessageAction({
  label: "Copy author ID",
  icon: "res://ic_mana_user",
  visible: (ctx) => settings.authorId && !!ctx.message?.author?.id,
  onPress: (ctx) => {
    const id = ctx.message?.author?.id;
    if (id) copied(id, "author ID");
  },
});
