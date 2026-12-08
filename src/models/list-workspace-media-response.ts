import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaItemSchema, type MediaItem } from "./media-item.js";

export type ListWorkspaceMediaResponse = {
  /** A list of media assets for the workspace. */
  media?: MediaItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkspaceMediaResponseSchema: Schema<ListWorkspaceMediaResponse> =
  s.object<ListWorkspaceMediaResponse>(
    {
      media: s.optional(s.array(s.lazy(() => mediaItemSchema))),
      _keysMap: {
        media: "Media",
      },
    },
    { additionalProperties: s.json() },
  );
