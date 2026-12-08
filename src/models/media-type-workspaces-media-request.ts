import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of media. Valid values are: IMAGE_LOGO_FAVICON and IMAGE_LOGO_HORIZONTAL. */
export const MediaTypeWorkspacesMediaRequest = {
  ImageLogoLightFavicon: "IMAGE_LOGO_LIGHT_FAVICON",
  ImageLogoDarkFavicon: "IMAGE_LOGO_DARK_FAVICON",
  ImageLogoLightHorizontal: "IMAGE_LOGO_LIGHT_HORIZONTAL",
  ImageLogoDarkHorizontal: "IMAGE_LOGO_DARK_HORIZONTAL",
} as const;
export type MediaTypeWorkspacesMediaRequest =
  | (typeof MediaTypeWorkspacesMediaRequest)[keyof typeof MediaTypeWorkspacesMediaRequest]
  | (string & {});

export const mediaTypeWorkspacesMediaRequestSchema: EnumSchema<MediaTypeWorkspacesMediaRequest> =
  s.enumOf<MediaTypeWorkspacesMediaRequest>(MediaTypeWorkspacesMediaRequest);
