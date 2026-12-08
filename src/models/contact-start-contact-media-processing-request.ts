import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureModeSchema, type FailureMode } from "./failure-mode.js";

export type ContactStartContactMediaProcessingRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId?: string;
  /** The identifier of the contact. */
  contactId?: string;
  /**
   * The Amazon Resource Name (ARN) of the Lambda processor. You can find the Amazon Resource Name
   * of the lambda in the lambda console.
   */
  processorArn?: string;
  /** The desired behavior for failed message processing. */
  failureMode?: FailureMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactStartContactMediaProcessingRequestSchema: Schema<ContactStartContactMediaProcessingRequest> =
  s.object<ContactStartContactMediaProcessingRequest>(
    {
      instanceId: s.optional(s.string()),
      contactId: s.optional(s.string()),
      processorArn: s.optional(s.string()),
      failureMode: s.optional(s.lazy(() => failureModeSchema)),
      _keysMap: {
        instanceId: "InstanceId",
        contactId: "ContactId",
        processorArn: "ProcessorArn",
        failureMode: "FailureMode",
      },
    },
    { additionalProperties: s.json() },
  );
