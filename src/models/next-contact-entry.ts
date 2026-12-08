import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nextContactMetadataSchema, type NextContactMetadata } from "./next-contact-metadata.js";
import { typeNextContactEntrySchema, type TypeNextContactEntry } from "./type-next-contact-entry.js";

export type NextContactEntry = {
  /** The type of the next contact entry. */
  type?: TypeNextContactEntry;
  /** Exactly one member is set. */
  nextContactMetadata?: NextContactMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nextContactEntrySchema: Schema<NextContactEntry> = s.object<NextContactEntry>(
  {
    type: s.optional(s.lazy(() => typeNextContactEntrySchema)),
    nextContactMetadata: s.optional(s.lazy(() => nextContactMetadataSchema)),
    _keysMap: {
      type: "Type",
      nextContactMetadata: "NextContactMetadata",
    },
  },
  { additionalProperties: s.json() },
);
