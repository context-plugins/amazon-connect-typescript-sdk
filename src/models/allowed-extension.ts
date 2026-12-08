import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AllowedExtension = {
  /**
   * The file extension. The extension must be between 1 and 10 characters and can contain only
   * alphanumeric characters, hyphens, and underscores.
   */
  extension: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowedExtensionSchema: Schema<AllowedExtension> = s.object<AllowedExtension>(
  {
    extension: s.string(),
    _keysMap: {
      extension: "Extension",
    },
  },
  { additionalProperties: s.json() },
);
