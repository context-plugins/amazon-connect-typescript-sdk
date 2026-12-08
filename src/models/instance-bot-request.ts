import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lexBotSchema, type LexBot } from "./lex-bot.js";
import { lexV2BotSchema, type LexV2Bot } from "./lex-v2-bot.js";

export type InstanceBotRequest = {
  lexBot?: LexBot;
  lexV2Bot?: LexV2Bot;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceBotRequestSchema: Schema<InstanceBotRequest> = s.object<InstanceBotRequest>(
  {
    lexBot: s.optional(s.lazy(() => lexBotSchema)),
    lexV2Bot: s.optional(s.lazy(() => lexV2BotSchema)),
    clientToken: s.optional(s.string()),
    _keysMap: {
      lexBot: "LexBot",
      lexV2Bot: "LexV2Bot",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
