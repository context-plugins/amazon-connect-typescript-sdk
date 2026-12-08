import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Consolidation = {
  /** A list of matching criteria. */
  matchingAttributesList: string[][];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consolidationSchema: Schema<Consolidation> = s.object<Consolidation>(
  {
    matchingAttributesList: s.array(s.array(s.string())),
    _keysMap: {
      matchingAttributesList: "MatchingAttributesList",
    },
  },
  { additionalProperties: s.json() },
);
