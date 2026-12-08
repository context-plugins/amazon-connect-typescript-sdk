import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sortAttributeSchema, type SortAttribute } from "./sort-attribute.js";

export type SegmentSort = {
  /** A list of attributes used to sort the segments and their ordering preferences. */
  attributes: SortAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentSortSchema: Schema<SegmentSort> = s.object<SegmentSort>(
  {
    attributes: s.array(s.lazy(() => sortAttributeSchema)),
    _keysMap: {
      attributes: "Attributes",
    },
  },
  { additionalProperties: s.json() },
);
