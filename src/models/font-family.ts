import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { defaultSchema, type Default } from "./default.js";

export type FontFamily = {
  /** The default font family to use in the workspace theme. */
  default?: Default;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fontFamilySchema: Schema<FontFamily> = s.object<FontFamily>(
  {
    default: s.optional(s.lazy(() => defaultSchema)),
    _keysMap: {
      default: "Default",
    },
  },
  { additionalProperties: s.json() },
);
