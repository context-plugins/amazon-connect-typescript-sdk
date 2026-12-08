import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusViewSchema, type StatusView } from "./status-view.js";
import { viewInputContentSchema, type ViewInputContent } from "./view-input-content.js";

export type ViewsRequest = {
  /**
   * A unique Id for each create view request to avoid duplicate view creation. For example, the
   * view is idempotent ClientToken is provided.
   */
  clientToken?: string;
  /**
   * Indicates the view status as either SAVED or PUBLISHED. The PUBLISHED status will initiate
   * validation on the content.
   */
  status: StatusView;
  content: ViewInputContent;
  /** The description of the view. */
  description?: string;
  /** The name of the view. */
  name: string;
  /**
   * The tags associated with the view resource (not specific to view version).These tags can be
   * used to organize, track, or control access for this resource. For example, { "tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewsRequestSchema: Schema<ViewsRequest> = s.object<ViewsRequest>(
  {
    clientToken: s.optional(s.string()),
    status: statusViewSchema,
    content: viewInputContentSchema,
    description: s.optional(s.string()),
    name: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      clientToken: "ClientToken",
      status: "Status",
      content: "Content",
      description: "Description",
      name: "Name",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
