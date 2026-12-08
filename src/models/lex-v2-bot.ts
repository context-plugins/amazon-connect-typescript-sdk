import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LexV2Bot = {
  /** The Amazon Resource Name (ARN) of the Amazon Lex V2 bot. */
  aliasArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lexV2BotSchema: Schema<LexV2Bot> = s.object<LexV2Bot>(
  {
    aliasArn: s.optional(s.string()),
    _keysMap: {
      aliasArn: "AliasArn",
    },
  },
  { additionalProperties: s.json() },
);
