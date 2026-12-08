import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quickConnectContactDataSchema, type QuickConnectContactData } from "./quick-connect-contact-data.js";

/** Exactly one member is set. */
export type NextContactMetadata = {
  quickConnectContactData?: QuickConnectContactData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nextContactMetadataSchema: Schema<NextContactMetadata> = s.object<NextContactMetadata>(
  {
    quickConnectContactData: s.optional(s.lazy(() => quickConnectContactDataSchema)),
    _keysMap: {
      quickConnectContactData: "QuickConnectContactData",
    },
  },
  { additionalProperties: s.json() },
);
