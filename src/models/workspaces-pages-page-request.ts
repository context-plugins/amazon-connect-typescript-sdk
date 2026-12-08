import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesPagesPageRequest = {
  /** The new page identifier, if changing the page name. */
  newPage?: string;
  /** The Amazon Resource Name (ARN) of the view to associate with the page. */
  resourceArn?: string;
  /** The URL-friendly identifier for the page. */
  slug?: string;
  /** A JSON string containing input parameters for the view. */
  inputData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesPagesPageRequestSchema: Schema<WorkspacesPagesPageRequest> =
  s.object<WorkspacesPagesPageRequest>(
    {
      newPage: s.optional(s.string()),
      resourceArn: s.optional(s.string()),
      slug: s.optional(s.string()),
      inputData: s.optional(s.string()),
      _keysMap: {
        newPage: "NewPage",
        resourceArn: "ResourceArn",
        slug: "Slug",
        inputData: "InputData",
      },
    },
    { additionalProperties: s.json() },
  );
