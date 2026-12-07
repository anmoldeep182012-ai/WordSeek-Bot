import { Composer, InlineKeyboard } from "grammy";

import { CommandsHelper } from "../util/commands-helper";
import {
  DISCUSSION_GROUP,
  DONATION_LINK,
  UPDATES_CHANNEL,
} from "../config/constants";

const composer = new Composer();

composer.command("start", async (ctx) => {
  const keyboard = new InlineKeyboard()
    .url(
      "Add me to your Group",
      `https://t.me/${ctx.me.username}?startgroup=true`,
    )
    .row()
    .url("Updates", UPDATES_CHANNEL)
    .text("Help", "help_howto")
    .url("Discussion", DISCUSSION_GROUP)
    .row()
    .url("Support", DONATION_LINK)
    .success();

  const message = `<b>Welcome to Infinity WordSeek</b>

A polished word-guessing game you can play directly on Telegram.

<blockquote><b>Quick start</b>
• Send /new to start a game
• Add Infinity WordSeek to a group to compete with friends
• Use /help to learn the rules and commands</blockquote>

Find the hidden word. Build your streak. Take the top spot.`;

  await ctx.reply(message, {
    parse_mode: "HTML",
    reply_markup: keyboard,
  });
});

CommandsHelper.addNewCommand("start", "Start Infinity WordSeek");

export const startCommand = composer;
