import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectTypeFieldSchema, type ObjectTypeField } from "./object-type-field.js";

export type DetectedProfileObjectType = {
  /** The format of sourceLastUpdatedTimestamp that was detected in fields. */
  sourceLastUpdatedTimestampFormat?: string;
  /** A map of the name and the ObjectType field. */
  fields?: Record<string, ObjectTypeField>;
  /** A list of unique keys that can be used to map data to a profile. */
  keys?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectedProfileObjectTypeSchema: Schema<DetectedProfileObjectType> =
  s.object<DetectedProfileObjectType>(
    {
      sourceLastUpdatedTimestampFormat: s.optional(s.string()),
      fields: s.optional(
        s.record(
          s.string(),
          s.lazy(() => objectTypeFieldSchema),
        ),
      ),
      keys: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        sourceLastUpdatedTimestampFormat: "SourceLastUpdatedTimestampFormat",
        fields: "Fields",
        keys: "Keys",
      },
    },
    { additionalProperties: s.json() },
  );
