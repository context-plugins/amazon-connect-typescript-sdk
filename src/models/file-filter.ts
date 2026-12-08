import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FileFilter = {
  /** The Amazon Resource Name (ARN) of the file. */
  fileArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileFilterSchema: Schema<FileFilter> = s.object<FileFilter>(
  {
    fileArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
