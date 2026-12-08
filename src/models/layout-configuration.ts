import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LayoutConfiguration = {
  /** Unique identifier of a layout. */
  defaultLayout?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const layoutConfigurationSchema: Schema<LayoutConfiguration> = s.object<LayoutConfiguration>(
  {
    defaultLayout: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
