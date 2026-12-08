import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IframeConfig = {
  /** The list of features that are allowed in the iframe. */
  allow?: string[];
  /** The list of sandbox attributes for the iframe. */
  sandbox?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iframeConfigSchema: Schema<IframeConfig> = s.object<IframeConfig>(
  {
    allow: s.optional(s.array(s.string())),
    sandbox: s.optional(s.array(s.string())),
    _keysMap: {
      allow: "Allow",
      sandbox: "Sandbox",
    },
  },
  { additionalProperties: s.json() },
);
