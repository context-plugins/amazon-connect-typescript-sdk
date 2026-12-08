import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedExtensionSchema, type AllowedExtension } from "./allowed-extension.js";

export type ExtensionConfiguration = {
  /** The list of allowed file extensions. */
  allowedExtensions: AllowedExtension[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extensionConfigurationSchema: Schema<ExtensionConfiguration> = s.object<ExtensionConfiguration>(
  {
    allowedExtensions: s.array(s.lazy(() => allowedExtensionSchema)),
    _keysMap: {
      allowedExtensions: "AllowedExtensions",
    },
  },
  { additionalProperties: s.json() },
);
