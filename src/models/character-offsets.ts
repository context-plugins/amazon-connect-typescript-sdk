import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CharacterOffsets = {
  /** The beginning of the issue. */
  beginOffsetChar: number;
  /** The end of the issue. */
  endOffsetChar: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const characterOffsetsSchema: Schema<CharacterOffsets> = s.object<CharacterOffsets>(
  {
    beginOffsetChar: s.int(),
    endOffsetChar: s.int(),
    _keysMap: {
      beginOffsetChar: "BeginOffsetChar",
      endOffsetChar: "EndOffsetChar",
    },
  },
  { additionalProperties: s.json() },
);
