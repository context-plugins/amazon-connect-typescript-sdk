import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachedFilesRequest = {
  /** The unique identifiers of the attached file resource. */
  fileIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachedFilesRequestSchema: Schema<AttachedFilesRequest> = s.object<AttachedFilesRequest>(
  {
    fileIds: s.array(s.string()),
    _keysMap: {
      fileIds: "FileIds",
    },
  },
  { additionalProperties: s.json() },
);
