import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectAttributeSchema, type ObjectAttribute } from "./object-attribute.js";

export type EventTriggerDimension = {
  /** A list of object attributes to be evaluated. */
  objectAttributes: ObjectAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTriggerDimensionSchema: Schema<EventTriggerDimension> = s.object<EventTriggerDimension>(
  {
    objectAttributes: s.array(s.lazy(() => objectAttributeSchema)),
    _keysMap: {
      objectAttributes: "ObjectAttributes",
    },
  },
  { additionalProperties: s.json() },
);
