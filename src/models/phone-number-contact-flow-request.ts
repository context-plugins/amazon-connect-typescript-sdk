import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhoneNumberContactFlowRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /** The identifier of the flow. */
  contactFlowId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberContactFlowRequestSchema: Schema<PhoneNumberContactFlowRequest> =
  s.object<PhoneNumberContactFlowRequest>(
    {
      instanceId: s.string(),
      contactFlowId: s.string(),
      _keysMap: {
        instanceId: "InstanceId",
        contactFlowId: "ContactFlowId",
      },
    },
    { additionalProperties: s.json() },
  );
