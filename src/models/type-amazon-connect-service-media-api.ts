import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of media. Valid values are: IMAGE_LOGO_FAVICON and IMAGE_LOGO_HORIZONTAL. */
export const TypeAmazonConnectServiceMediaApi = {
  ImageLogoLightFavicon: "IMAGE_LOGO_LIGHT_FAVICON",
  ImageLogoDarkFavicon: "IMAGE_LOGO_DARK_FAVICON",
  ImageLogoLightHorizontal: "IMAGE_LOGO_LIGHT_HORIZONTAL",
  ImageLogoDarkHorizontal: "IMAGE_LOGO_DARK_HORIZONTAL",
} as const;
export type TypeAmazonConnectServiceMediaApi =
  | (typeof TypeAmazonConnectServiceMediaApi)[keyof typeof TypeAmazonConnectServiceMediaApi]
  | (string & {});

export const typeAmazonConnectServiceMediaApiSchema: EnumSchema<TypeAmazonConnectServiceMediaApi> =
  s.enumOf<TypeAmazonConnectServiceMediaApi>(TypeAmazonConnectServiceMediaApi);
