import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ViewContent = {
  /** The data schema matching data that the view template must be provided to render. */
  inputSchema?: string;
  /** The view template representing the structure of the view. */
  template?: string;
  /** A list of possible actions from the view. */
  actions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewContentSchema: Schema<ViewContent> = s.object<ViewContent>(
  {
    inputSchema: s.optional(s.string()),
    template: s.optional(s.string()),
    actions: s.optional(s.array(s.string())),
    _keysMap: {
      inputSchema: "InputSchema",
      template: "Template",
      actions: "Actions",
    },
  },
  { additionalProperties: s.json() },
);
