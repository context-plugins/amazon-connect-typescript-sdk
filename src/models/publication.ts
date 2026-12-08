import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Publication = {
  /** The name of the publication. */
  event: string;
  /** The JSON schema of the publication event. */
  schema: string;
  /** The description of the publication. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicationSchema: Schema<Publication> = s.object<Publication>(
  {
    event: s.string(),
    schema: s.string(),
    description: s.optional(s.string()),
    _keysMap: {
      event: "Event",
      schema: "Schema",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
