import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParentChildFieldOptionsMapping = {
  /** The value in the parent field. */
  parentFieldOptionValue: string;
  /** A list of allowed values in the child field. */
  childFieldOptionValues: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parentChildFieldOptionsMappingSchema: Schema<ParentChildFieldOptionsMapping> =
  s.object<ParentChildFieldOptionsMapping>(
    {
      parentFieldOptionValue: s.string(),
      childFieldOptionValues: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
