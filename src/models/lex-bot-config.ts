import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lexBotSchema, type LexBot } from "./lex-bot.js";
import { lexV2BotSchema, type LexV2Bot } from "./lex-v2-bot.js";

export type LexBotConfig = {
  lexBot?: LexBot;
  lexV2Bot?: LexV2Bot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lexBotConfigSchema: Schema<LexBotConfig> = s.object<LexBotConfig>(
  {
    lexBot: s.optional(s.lazy(() => lexBotSchema)),
    lexV2Bot: s.optional(s.lazy(() => lexV2BotSchema)),
    _keysMap: {
      lexBot: "LexBot",
      lexV2Bot: "LexV2Bot",
    },
  },
  { additionalProperties: s.json() },
);
