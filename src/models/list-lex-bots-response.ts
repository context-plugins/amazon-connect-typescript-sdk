import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lexBotSchema, type LexBot } from "./lex-bot.js";

export type ListLexBotsResponse = {
  /**
   * The names and Amazon Web Services Regions of the Amazon Lex bots associated with the specified
   * instance.
   */
  lexBots?: LexBot[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLexBotsResponseSchema: Schema<ListLexBotsResponse> = s.object<ListLexBotsResponse>(
  {
    lexBots: s.optional(s.array(s.lazy(() => lexBotSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      lexBots: "LexBots",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
