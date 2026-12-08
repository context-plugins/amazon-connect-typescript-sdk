import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FileContent = {
  /** The Amazon Resource Name (ARN) of a File in Connect Customer. */
  fileArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileContentSchema: Schema<FileContent> = s.object<FileContent>(
  {
    fileArn: s.string(),
  },
  { additionalProperties: s.json() },
);
