import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ViewInputContent = {
  /** The view template representing the structure of the view. */
  template?: string;
  /** A list of possible actions from the view. */
  actions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewInputContentSchema: Schema<ViewInputContent> = s.object<ViewInputContent>(
  {
    template: s.optional(s.string()),
    actions: s.optional(s.array(s.string())),
    _keysMap: {
      template: "Template",
      actions: "Actions",
    },
  },
  { additionalProperties: s.json() },
);
