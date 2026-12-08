import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fontFamilySchema, type FontFamily } from "./font-family.js";

export type WorkspaceThemeTypography = {
  fontFamily?: FontFamily;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceThemeTypographySchema: Schema<WorkspaceThemeTypography> =
  s.object<WorkspaceThemeTypography>(
    {
      fontFamily: s.optional(s.lazy(() => fontFamilySchema)),
      _keysMap: {
        fontFamily: "FontFamily",
      },
    },
    { additionalProperties: s.json() },
  );
