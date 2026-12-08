import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaTypeWorkspacesMediaRequestSchema,
  type MediaTypeWorkspacesMediaRequest,
} from "./media-type-workspaces-media-request.js";

export type WorkspacesMediaRequest = {
  /** The type of media. Valid values are: IMAGE_LOGO_FAVICON and IMAGE_LOGO_HORIZONTAL. */
  mediaType: MediaTypeWorkspacesMediaRequest;
  /** The media source. Can be an S3 presigned URL or a base64-encoded string. */
  mediaSource: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesMediaRequestSchema: Schema<WorkspacesMediaRequest> = s.object<WorkspacesMediaRequest>(
  {
    mediaType: mediaTypeWorkspacesMediaRequestSchema,
    mediaSource: s.string(),
    _keysMap: {
      mediaType: "MediaType",
      mediaSource: "MediaSource",
    },
  },
  { additionalProperties: s.json() },
);
