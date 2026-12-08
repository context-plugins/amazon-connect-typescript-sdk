import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonConnectServiceMediaApiSchema,
  type TypeAmazonConnectServiceMediaApi,
} from "./type-amazon-connect-service-media-api.js";

export type MediaItem = {
  /** The type of media. Valid values are: IMAGE_LOGO_FAVICON and IMAGE_LOGO_HORIZONTAL. */
  type?: TypeAmazonConnectServiceMediaApi;
  /** The source URL or data for the media asset. */
  source?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaItemSchema: Schema<MediaItem> = s.object<MediaItem>(
  {
    type: s.optional(s.lazy(() => typeAmazonConnectServiceMediaApiSchema)),
    source: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      source: "Source",
    },
  },
  { additionalProperties: s.json() },
);
