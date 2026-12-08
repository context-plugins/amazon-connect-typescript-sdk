import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { layoutContentSchema, type LayoutContent } from "./layout-content.js";

export type GetLayoutResponse = {
  /** The unique identifier of the layout. */
  layoutId: string;
  /** The Amazon Resource Name (ARN) of the newly created layout. */
  layoutArn: string;
  /** The name of the layout. It must be unique. */
  name: string;
  /** Exactly one member is set. */
  content: LayoutContent;
  /**
   * A map of key-value pairs that represent tags on a resource. Tags are used to organize, track,
   * or control access for this resource.
   */
  tags?: Record<string, string>;
  /** Denotes whether or not the resource has been deleted. */
  deleted?: boolean;
  /** Timestamp at which the resource was created. */
  createdTime?: Date;
  /** Timestamp at which the resource was created or last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLayoutResponseSchema: Schema<GetLayoutResponse> = s.object<GetLayoutResponse>(
  {
    layoutId: s.string(),
    layoutArn: s.string(),
    name: s.string(),
    content: layoutContentSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    deleted: s.optional(s.boolean()),
    createdTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
