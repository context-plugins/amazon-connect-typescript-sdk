import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lexBotConfigSchema, type LexBotConfig } from "./lex-bot-config.js";

export type ListBotsResponse = {
  /**
   * The names and Amazon Web Services Regions of the Amazon Lex or Amazon Lex V2 bots associated
   * with the specified instance.
   */
  lexBots?: LexBotConfig[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBotsResponseSchema: Schema<ListBotsResponse> = s.object<ListBotsResponse>(
  {
    lexBots: s.optional(s.array(s.lazy(() => lexBotConfigSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      lexBots: "LexBots",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
