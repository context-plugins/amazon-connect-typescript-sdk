import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imagesLogoSchema, type ImagesLogo } from "./images-logo.js";

export type WorkspaceThemeImages = {
  logo?: ImagesLogo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceThemeImagesSchema: Schema<WorkspaceThemeImages> = s.object<WorkspaceThemeImages>(
  {
    logo: s.optional(s.lazy(() => imagesLogoSchema)),
    _keysMap: {
      logo: "Logo",
    },
  },
  { additionalProperties: s.json() },
);
