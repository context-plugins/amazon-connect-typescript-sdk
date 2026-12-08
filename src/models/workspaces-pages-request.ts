import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesPagesRequest = {
  /** The Amazon Resource Name (ARN) of the view to associate with the page. */
  resourceArn: string;
  /**
   * The page identifier. Valid system pages include HOME and AGENT_EXPERIENCE. Custom pages cannot
   * use the aws: or connect: prefixes.
   */
  page: string;
  /** The URL-friendly identifier for the page. */
  slug?: string;
  /**
   * A JSON string containing input parameters for the view, validated against the view's input
   * schema.
   */
  inputData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesPagesRequestSchema: Schema<WorkspacesPagesRequest> = s.object<WorkspacesPagesRequest>(
  {
    resourceArn: s.string(),
    page: s.string(),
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
