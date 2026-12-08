import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MediaType = {
  ImageLogoLightFavicon: "IMAGE_LOGO_LIGHT_FAVICON",
  ImageLogoDarkFavicon: "IMAGE_LOGO_DARK_FAVICON",
  ImageLogoLightHorizontal: "IMAGE_LOGO_LIGHT_HORIZONTAL",
  ImageLogoDarkHorizontal: "IMAGE_LOGO_DARK_HORIZONTAL",
} as const;
export type MediaType = (typeof MediaType)[keyof typeof MediaType] | (string & {});

export const mediaTypeSchema: EnumSchema<MediaType> = s.enumOf<MediaType>(MediaType);
