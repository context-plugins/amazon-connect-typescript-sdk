import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capTypeSchema, type CapType } from "./cap-type.js";

export type DiversityColumn = {
  /**
   * The name of the item catalog column on which to apply the diversity cap. The column must be
   * defined in the recommender schema.
   */
  name: string;
  /**
   * The type of diversity cap to apply. Valid values are PERCENTAGE (interpret Target as a
   * percentage of returned items) and VALUE (interpret Target as an absolute count).
   */
  capType: CapType;
  /**
   * The diversity cap target. Either an integer literal (for example, "25") or a placeholder
   * expression of the form $name whose value is supplied at inference time through
   * GetProfileRecommendations.
   */
  target: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diversityColumnSchema: Schema<DiversityColumn> = s.object<DiversityColumn>(
  {
    name: s.string(),
    capType: capTypeSchema,
    target: s.string(),
    _keysMap: {
      name: "Name",
      capType: "CapType",
      target: "Target",
    },
  },
  { additionalProperties: s.json() },
);
