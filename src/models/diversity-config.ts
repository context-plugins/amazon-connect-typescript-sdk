import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diversityColumnSchema, type DiversityColumn } from "./diversity-column.js";

export type DiversityConfig = {
  /**
   * A list of up to two diversity columns. Each column defines a cap on the number or percentage of
   * recommended items that share the same value for that column.
   */
  diversityColumns?: DiversityColumn[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diversityConfigSchema: Schema<DiversityConfig> = s.object<DiversityConfig>(
  {
    diversityColumns: s.optional(s.array(s.lazy(() => diversityColumnSchema))),
    _keysMap: {
      diversityColumns: "DiversityColumns",
    },
  },
  { additionalProperties: s.json() },
);
