import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowModulesContentRequest = {
  /**
   * The JSON string that represents the content of the flow. For an example, see Example flow in
   * Connect Customer Flow language.
   */
  content?: string;
  /** Serialized JSON string of the flow module Settings schema. */
  settings?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowModulesContentRequestSchema: Schema<ContactFlowModulesContentRequest> =
  s.object<ContactFlowModulesContentRequest>(
    {
      content: s.optional(s.string()),
      settings: s.optional(s.string()),
      _keysMap: {
        content: "Content",
        settings: "Settings",
      },
    },
    { additionalProperties: s.json() },
  );
