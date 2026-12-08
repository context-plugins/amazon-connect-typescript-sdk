import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateContactFlowResponse = {
  /** The identifier of the flow. */
  contactFlowId?: string;
  /** The Amazon Resource Name (ARN) of the flow. */
  contactFlowArn?: string;
  /** Indicates the checksum value of the latest published flow content. */
  flowContentSha256?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContactFlowResponseSchema: Schema<CreateContactFlowResponse> =
  s.object<CreateContactFlowResponse>(
    {
      contactFlowId: s.optional(s.string()),
      contactFlowArn: s.optional(s.string()),
      flowContentSha256: s.optional(s.string()),
      _keysMap: {
        contactFlowId: "ContactFlowId",
        contactFlowArn: "ContactFlowArn",
        flowContentSha256: "FlowContentSha256",
      },
    },
    { additionalProperties: s.json() },
  );
