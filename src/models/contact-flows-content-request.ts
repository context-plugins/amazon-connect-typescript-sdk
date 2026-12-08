import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowsContentRequest = {
  /**
   * The JSON string that represents the content of the flow. For an example, see Example flow in
   * Connect Customer Flow language. Length Constraints: Minimum length of 1. Maximum length of
   * 256000.
   */
  content: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowsContentRequestSchema: Schema<ContactFlowsContentRequest> =
  s.object<ContactFlowsContentRequest>(
    {
      content: s.string(),
      _keysMap: {
        content: "Content",
      },
    },
    { additionalProperties: s.json() },
  );
