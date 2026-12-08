import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacePage = {
  /** The Amazon Resource Name (ARN) of the view associated with this page. */
  resourceArn?: string;
  /** The page identifier. System pages include HOME and AGENT_EXPERIENCE. */
  page?: string;
  /** The URL-friendly identifier for the page. */
  slug?: string;
  /** A JSON string containing input parameters passed to the view when the page is rendered. */
  inputData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacePageSchema: Schema<WorkspacePage> = s.object<WorkspacePage>(
  {
    resourceArn: s.optional(s.string()),
    page: s.optional(s.string()),
    slug: s.optional(s.string()),
    inputData: s.optional(s.string()),
    _keysMap: {
      resourceArn: "ResourceArn",
      page: "Page",
      slug: "Slug",
      inputData: "InputData",
    },
  },
  { additionalProperties: s.json() },
);
