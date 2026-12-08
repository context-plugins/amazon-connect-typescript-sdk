import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LexBot = {
  /** The name of the Amazon Lex bot. */
  name: string;
  /** The Amazon Web Services Region where the Amazon Lex bot was created. */
  lexRegion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lexBotSchema: Schema<LexBot> = s.object<LexBot>(
  {
    name: s.string(),
    lexRegion: s.string(),
    _keysMap: {
      name: "Name",
      lexRegion: "LexRegion",
    },
  },
  { additionalProperties: s.json() },
);
